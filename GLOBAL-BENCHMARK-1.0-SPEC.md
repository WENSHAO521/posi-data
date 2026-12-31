# GLOBAL-BENCHMARK-1.0: the comparison population

**Status: experimental (shadow).** The published Citation Ranking keeps the
cohort rule of [POSI-EVAL-1.0](./POSI-EVAL-1.0-SPEC.md) § 5 and § 9, and no
ranking reads this method. Not yet independently reviewed. The target is the
edition of December 2027.

Version: `GLOBAL-BENCHMARK-1.0-shadow.1`. Implementation: posi-engine
`src/benchmark/`, `scripts/benchmark/`. First snapshot:
[benchmarks/GB-2025-shadow.1](./benchmarks/GB-2025-shadow.1/manifest.json), replaced by
[GB-2025-shadow.2](./benchmarks/GB-2025-shadow.2/manifest.json) and then by
[GB-2025-shadow.3](./benchmarks/GB-2025-shadow.3/manifest.json), the current one.
Evidence: [audits/next-generation-phase-4b-2026-12](./audits/next-generation-phase-4b-2026-12/README.md).

## 1. What it is for

A percentile says how a journal stands among others. This document says who the
others are, why a journal is not among them, and how that is recorded each year.
It computes no percentile, quartile or zone.

Being in the population is not an award, being outside it is not a criticism, and
neither means that POSI has certified a journal.

## 2. Populations

| Population | A journal is in it when |
|---|---|
| Global Journal Registry | it is in the global corpus ([GLOBAL-INDEX-1.0](./GLOBAL-INDEX-1.0-SPEC.md)); POSI indexes all of these |
| Active | its identity is settled and it published eligible items in the window |
| Evaluation eligible | the ranking indicator can be stated for it |
| **Benchmark journal** | and its subject category is known with high confidence, or was set by a reviewer |
| Ranking eligible | and its category has at least 20 benchmark journals |
| Core Collection | it passed PQF. Independent of all the others, and read by none of their rules |

Each of the first five lies within the one before.

## 3. Conditions

The ranking indicator is PNCI-2.0 ([CITATION-INDICATORS-2.0](./CITATION-INDICATORS-2.0-SPEC.md)),
so the window, eligible items and data limits are its own. All reasons that apply
are recorded; a journal leaves at the first.

| Step | Reason | When |
|---|---|---|
| Identity | `identity_conflict` | its ISSNs belong to more than one registered journal |
| | `identity_shared` | it shares a registered journal with another entry |
| Publications | `not_in_sources` | no source used places a publication in it |
| | `no_items_in_window` | nothing eligible published in the window |
| | `mostly_other_paper_types` | more conference papers, preprints and chapters than eligible items |
| Data | `too_few_items` | under 10 items |
| | `citations_not_observable` | citations observable for under 75% of the items |
| | `inventory_incomplete` | under 50% of the DOIs that Crossref counts |
| | `no_comparison_group` | no usable group for expected citations |
| Subject | `subject_unknown` | none could be derived |
| | `no_single_category` | no category holds 35% of its publications |
| | `subject_uncertain` | a leading category, but not at high confidence |

A member is `provisional` with 10 to 19 items, with items in one year only, or
with a provisional indicator. **Provisional members count in the population**, as
in the published ranking: otherwise a journal's percentile would depend on whether
small journals are shown.

Nothing is excluded for having no DOI, for its language, country or publisher, for
being absent from a commercial database, or for low values. The rule does not
receive a citation count, a value, a publisher or a country, and a test holds it to
that. What it cannot prevent is said in § 6.

## 4. Categories

A journal counts once, in its primary category
([PSC-CROSSWALK-1.0](./PSC-CROSSWALK.md) § 6). Limits by size are those of
POSI-EVAL-1.0 § 9: 20 for a rank, 30 for a provisional zone, 50 for a zone. A
category below 20 is not merged with another to reach it.

## 5. Annual snapshots

`benchmarks/GB-<year>-shadow.<revision>/` holds:

| File | Content |
|---|---|
| `manifest.json` | method, versions, window, cutoff, SHA-256 of every input and file |
| `criteria.json` | the rules and limits as data |
| `populations.json`, `exclusions.json` | sizes; every reason with the journals that leave at it, those it applies to, and those with no other reason |
| `categories.json` | the subject population: members, their items and citations, and active journals of that category left out |
| `composition.json` | every population by region, country, language, size, age, DOI, access and publisher size. Countries and languages with under 100 active journals are added up in one entry |
| `publications.json` | the publication population: comparison groups by category, year and type |

The list of journals is kept but not published while the method is a shadow; the
manifest holds its SHA-256. posi-engine's `verify.mjs` derives every total from
it again.

- A snapshot is never edited. The validation of this repository fails if a file
  does not match its manifest, or if a pull request changes or removes one without
  a recorded decision.
- A correction is a new revision that names the one it replaces and why.
- An edition names the snapshot it was computed with. A later snapshot does not
  change an earlier edition.
- Between snapshots, journals that joined, left or changed category are counted
  with the reason, following keys that changed.

## 6. Limits

- **Journals without DOIs are almost absent.** They are not excluded for it, but
  their citations can seldom be observed, and a zero would be invented. An item
  without a DOI becomes observable by being cited, so those that do enter are the
  cited ones. From GB-2025-shadow.2 on the same holds for journals whose DOIs are
  mostly unregistered or registered at DataCite.
- A journal whose subject is not certain has a value but no place. This falls more
  often on some regions than on others.
- The registry holds the journals with an ISSN that OpenAlex or Crossref know. It
  is not a census of the world's journals.
- Country, language and age come from OpenAlex and are missing or wrong for some
  journals. They describe the population and decide nothing.

## 7. To be decided before this comes into force

- Whether a journal of several subjects counts in each by weight.
- Whether journals of medium subject confidence count.
- Whether the list of journals is published with their reasons.
- A category of under 20 journals: none, or a wider one.
- Independent review.

## 8. Changelog

- **GLOBAL-BENCHMARK-1.0-shadow.1** (2026-12-31): initial version.
