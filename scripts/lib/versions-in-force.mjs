/**
 * versions-in-force.mjs — nothing experimental is published as official (GOVERNANCE-1.0.md § 1).
 *
 * The validator checks this on pull requests, but the yearly ranking import pushes to the default branch directly.
 * publish-data-snapshot.mjs therefore asks again before it writes a snapshot. The status in
 * governance/methodologies.json is the switch: a version is published once it is marked in force there.
 */

/** Manifest fields that name the version published results were computed with, and their method in the registry. */
export const VERSION_FIELDS = Object.freeze({
  ajr_e_version: 'AJR-E',
  ajr_m_version: 'AJR-M',
  psc_crosswalk_version: 'PSC',
  citation_rank_version: 'CITATION-RANK',
  pnci_version: 'PNCI',
  zones_version: 'POSI-ZONES',
  pcs_version: 'PCS',
  pci_version: 'PCI',
})

/**
 * @param {Record<string, unknown>} versions - a snapshot manifest's version fields; 'Pending' means no data yet
 * @param {{ id: string, version: string, status: string, stamps: string[], previous_versions: string[] }[]} methods
 * @returns {string[]} one line per version that is not, and never was, in force
 */
export function versionsNotInForce(versions, methods) {
  return Object.entries(VERSION_FIELDS).flatMap(([field, id]) => {
    const version = versions[field]
    if (version == null || version === 'Pending') return []
    const allowed = [...new Set(methods.filter(m => m.id === id && m.status !== 'experimental').flatMap(m => [m.version, ...m.stamps, ...m.previous_versions]))]
    return allowed.includes(version) ? [] : [`${field} is ${version}, which governance/methodologies.json does not have in force (${allowed.join(', ') || 'none'})`]
  })
}

/**
 * An edition file is named by its metric year, and the newest name is the one published. PNCI-1.0 and PNCI-2.0 number
 * the year differently, so a file under another year's name would replace that year's published edition.
 */
export function editionYearProblem(name, file, edition) {
  const year = Number(/-(\d{4})\.json(?:\.gz)?$/.exec(file ?? '')?.[1])
  return edition && edition.metric_year !== year ? [`the ${name} edition ${file} says it is of ${edition.metric_year}`] : []
}
