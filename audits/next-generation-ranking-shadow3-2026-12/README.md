# Next Generation: benchmark and ranking on the register of retractions (2026-12-31)

The shadow benchmark ([phase 4B](../next-generation-phase-4b-2026-12/README.md)) and
shadow Citation Ranking 2.0 ([phase 4C](../next-generation-phase-4c-2026-12/README.md))
still rested on PNCI-2.0-shadow.2. They are made again here on
[shadow.3](../next-generation-retractions-2026-12/README.md), which reads the register of
retractions and leaves notices out. Rules and limits are the same. **No published value
was changed.** Not yet independently reviewed. No journal is named.

Files: `comparison.json` (before and after), `ranking-summary.json`,
`ranking-validation.json`, `benchmark-validation.json`. Snapshot:
[GB-2025-shadow.3](../../benchmarks/GB-2025-shadow.3/manifest.json).

## Result

1. **The benchmark holds the same 56,471 journals.** None joins, leaves or changes
   category.
2. **The ranking hardly moves.** All 56,432 ranked journals stay; 58 change quartile (30
   up, 28 down) and 41 change zone. 81 move by more than one percentile point.
3. **The few large moves are journals with many retractions, and they go up.** The 12
   that rise by more than 5 points, at most 16, had published 4,147 notices in the
   window, nearly all of retractions. In the median journal of these, a third of the items
   were retracted.
4. **This has to be decided before the method comes into force.** Of the 63 ranked
   journals with 5% or more of their items retracted, 36 stand in Q1 and 22 in Q2.

## Before and after

| | on shadow.2 | on shadow.3 |
|---|---:|---:|
| Active journals | 118,606 | 118,601 |
| Benchmark journals | 56,471 | 56,471 |
| of these provisional | 9,789 | 9,789 |
| Ranked | 56,432 | 56,432 |
| Position only | 32,998 | 32,998 |
| of these with a quartile | 16,460 | 16,465 |
| Same quartile as in the edition of 2026 | 65% | 65% |
| Quartile holds in 90% of redraws | 55% | 55% |

- Five journals are no longer active: all they had in the window were notices.
- 661 journals move by more than 0.2 points. 46 of the 58 that change quartile have a
  value that changed by less than 1%: they stood at the line, and the averages they are
  compared with moved a little.
- Among positions, 33 journals gain a quartile, 28 lose it and one gets another.
- The distance of journals with DOIs at other agencies to comparable Crossref journals
  stays at 17 points, and the findings of phase 4C hold.

## Journals with many retractions

| Items of 2021 to 2024 taken back | Ranked | Rose by over 1 point | Fell by over 1 point | In Q1 now |
|---|---:|---:|---:|---:|
| none | 54,173 | 9 | 13 | 23% |
| under 1% | 1,945 | 5 | 0 | 71% |
| 1 to 5% | 251 | 16 | 2 | 57% |
| 5% or more | 63 | 36 | 0 | 57% |

- **Why they rise.** A retraction notice used to count as an article without citations.
  A journal that retracted 200 articles had 200 empty items more. Citations made before
  a retraction count now too. Both are corrections: the retracted articles stay in the
  denominator, and what is measured is citation.
- **What the ranking then says.** Most of these journals were high before as well. The
  rank does not show that a large part of what was cited did not stand. The citation
  signals of [phase 5B](../next-generation-phase-5b-2026-12/README.md) do not catch it
  either: for 2025, one of the 63 is flagged, 54 have no signal, 8 were not assessed.
- The rows are not a scale of integrity. Large journals more often have a retraction, and
  a journal that looks for bad articles retracts more.

**Proposal, not applied:** keep the value and the rank rule, and mark a journal whose
retracted items pass a limit, holding its quartile and zone until a person has looked at
it. It is open in [CITATION-RANK-2.0](../../CITATION-RANK-2.0-SPEC.md) § 7.

## Checks

- The indicators were computed again from the citation graph and are the file of the
  retraction audit, byte for byte. Registry, identities, subjects, Core Collection and
  taxonomy have the SHA-256 of GB-2025-shadow.2, so only the indicators and the graph
  differ.
- The snapshot agrees with its manifest and was derived again from its journal list.
- Percentiles and quartiles were counted again in SQL for all 56,432 journals without a
  difference. The ranking made twice has the same SHA-256.
- The 4,147 publications left out in the 12 journals that move most all have the wording
  of a notice in their title; six of each journal were read.
- DOI kind, language and age of journals are now read from the graph with the register.
  For this the inventory is counted again; on the graph without the register the same
  query gives the old inventory exactly.

## Conflict of interest

None of the 32 Core Collection journals is in the benchmark, has a rank or has a position,
before or after. That includes the 14 of the operator, Panorama Scholarly Group, and the 3
of Asia Technology Research Institute, a publishing partner of POSI. No rule reads a
publisher.

## Limits

- The limits of the register hold here: works without a DOI are not matched, and 57 pairs
  are registered the wrong way round.
- 5% is a line for this table and not a proposed limit.
- One graph, one metric year.
