#!/usr/bin/env node
/**
 * repair-issn-countries.mjs
 *
 * Corrects the country fields of discovered journals. Dry run unless --write.
 *
 * 1. registration_country (screening/discovered-screening.jsonl), the country of the ISSN registration: replaced for
 *    the journals in audits/data-quality/issn-country-2026-12-31/checked.csv whose ISSN record names another country.
 *    Every line there was looked up on its own in the ISSN Portal; lines whose action is not "correct" are left alone.
 * 2. country (journals/discovered/*.jsonl), an ISO 3166-1 code: a MARC code that was read as ISO (MARC "sa" is South
 *    Africa, ISO SA Saudi Arabia) becomes the ISO code of the country MARC means, when the ISSN record confirms it; a
 *    retired code becomes the current one (SU -> RU, FX -> FR, UK -> GB ...). Otherwise country stays: it is the
 *    publisher's country, which may differ from the country of registration.
 *
 *   node scripts/repair-issn-countries.mjs [--write]
 */
import { readFileSync, readdirSync, writeFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const WRITE = process.argv.includes('--write')
const NOW = new Date().toISOString()
const RETIRED = { SU: 'RU', FX: 'FR', UK: 'GB', YU: 'RS', ZR: 'CD', HV: 'BF', TP: 'TL' }
// MARC country code (upper case) -> ISO, for the codes that are also ISO codes of another country.
const MARC = { AE: 'DZ', AT: 'AU', BG: 'BD', BN: 'BA', CC: 'CN', NE: 'NL', SA: 'ZA', SI: 'SG', UA: 'EG' }

const [head, ...lines] = readFileSync(join(ROOT, 'audits/data-quality/issn-country-2026-12-31/checked.csv'), 'utf8').trim().split('\n')
const cols = head.split(',')
const checked = new Map(lines.map((l) => { const v = l.split(','); const r = Object.fromEntries(cols.map((c, i) => [c, v[i]])); return [r.posi_id, r] }))

const stats = { registration_country: 0, country_marc: 0, country_retired: 0 }

const screenFile = join(ROOT, 'screening/discovered-screening.jsonl')
const screening = readFileSync(screenFile, 'utf8').split('\n').map((line) => {
  if (!line.trim()) return line
  const s = JSON.parse(line)
  const c = checked.get(s.posi_id)
  if (c?.action !== 'correct' || s.registration_country !== c.before) return line
  s.registration_country = c.issn_record
  s.updated_at = NOW
  stats.registration_country++
  return JSON.stringify(s)
})
if (WRITE) writeFileSync(screenFile, screening.join('\n'), 'utf8')

const dir = join(ROOT, 'journals/discovered')
const byCode = {}
for (const f of readdirSync(dir).filter((x) => x.endsWith('.jsonl')).sort()) {
  let n = 0
  const out = readFileSync(join(dir, f), 'utf8').split('\n').map((line) => {
    if (!line.trim()) return line
    const r = JSON.parse(line)
    const c = checked.get(r.id)
    let to = RETIRED[r.country], why = 'country_retired'
    const marc = MARC[r.country]
    // Confirmed by the ISSN record, or from the publisher expansion, whose NE and CC are all MARC (Elsevier and Chinese journals).
    if (marc && (c?.issn_record_iso === marc || (f === 'publisher-expansion-2026.jsonl' && ['NE', 'CC'].includes(r.country)))) { to = marc; why = 'country_marc' }
    if (!to) return line
    byCode[`${r.country} -> ${to}`] = (byCode[`${r.country} -> ${to}`] ?? 0) + 1
    r.provenance.push({ source: 'posi_curation', source_record_id: `country:${r.country}->${to}`, retrieved_at: NOW, license: null })
    r.country = to
    r.updated_at = NOW
    stats[why]++; n++
    return JSON.stringify(r)
  })
  if (n && WRITE) writeFileSync(join(dir, f), out.join('\n'), 'utf8')
}
console.log(WRITE ? 'written' : 'dry run', stats, byCode)
