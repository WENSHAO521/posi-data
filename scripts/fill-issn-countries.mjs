#!/usr/bin/env node
/**
 * fill-issn-countries.mjs
 *
 * Fills an empty registration_country in screening/discovered-screening.jsonl from
 * audits/data-quality/issn-country-2026-12-31/filled.csv (OpenAlex's country for the ISSN, or the ISSN record where it
 * was looked up; the source column says which). A value that is already there is never changed. Dry run unless --write.
 *
 *   node scripts/fill-issn-countries.mjs [--write]
 */
import { readFileSync, writeFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const WRITE = process.argv.includes('--write')
const NOW = new Date().toISOString()
const fill = new Map(readFileSync(join(ROOT, 'audits/data-quality/issn-country-2026-12-31/filled.csv'), 'utf8').trim().split('\n').slice(1)
  .map((l) => l.split(',')).map(([id, , , country]) => [id, country]))

const file = join(ROOT, 'screening/discovered-screening.jsonl')
let filled = 0, left = 0
const out = readFileSync(file, 'utf8').split('\n').map((line) => {
  if (!line.trim()) return line
  const s = JSON.parse(line)
  if (s.registration_country) return line
  if (!fill.has(s.posi_id)) { left++; return line }
  s.registration_country = fill.get(s.posi_id)
  s.updated_at = NOW
  filled++
  return JSON.stringify(s)
})
if (WRITE) writeFileSync(file, out.join('\n'), 'utf8')
console.log(WRITE ? 'written' : 'dry run', { filled, still_empty: left })
