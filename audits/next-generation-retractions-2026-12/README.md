# Next Generation: the register of retractions in the shadow methods (2026-12-31)

The shadow indicators read OpenAlex's flag for retracted works, which has no date and
also marks notices. They now read the register of
[phase 5A](../next-generation-phase-5a-2026-12/README.md)
([CITATION-INDICATORS-2.0](../../CITATION-INDICATORS-2.0-SPEC.md) § 2, shadow.3). The
shadow AJR of [phase 3B](../next-generation-phase-3b-2026-12/README.md) and the citation
signals of [phase 5B](../next-generation-phase-5b-2026-12/README.md) were then run again
once, on the new indicators. **No published value was changed.** Not yet independently
reviewed. No journal is named.

Files: `comparison.json` (every step, before and after); `indicators-`, `ajr-` and
`signals-summary.json` (the runs) and `-validation.json` (their checks).

## Result

1. **Few journals are affected, some of them much.** Of 69,959 journals with 20 items
   or more, 514 change their PCI by 1% or more and 114 by 5% or more. No journal gains or
   loses a value.
2. **Most of the largest changes come from notices, not retractions.** Corrections
   counted as uncited articles lowered the PCI of the journals that publish them.
3. **The shadow AJR hardly moves with this step:** 3 of 175,540 journals change stage and
   no rating changes its letter. What did move it is the step before, on DOIs that do not
   exist: 1,730 journals are no longer mature, 22 of 183 AJR-M ratings get another letter.
4. **The signals are stable:** 1,151 journals are flagged for 2025, before 1,152.

## What the register changes in the graph

| | |
|---|---:|
| Journal publications flagged by OpenAlex | 120,893 |
| Taken back according to the register | 76,610 |
| of these, date unknown | 11,756 |
| Notices left out (2020 on) | 28,887 |
| Citations not counted, made after the work was taken back or undated | 278,204 |

- 610,299 dated citations from standing works go to works that were taken back; 385,575
  came before that day and now count. For 14,214 of these (3.7%) the order rests on a
  citing date of 1 January, which may stand for a year alone.
- 60,202 citations are not counted because the day a work was taken back is unknown.
- The register names 30,803 publications as notices. 1,916 (6%) stay items: 1,301 whose
  title is that of an article, 454 with ten references or more, 138 themselves taken
  back, 19 older than the work they are about, 4 without a known title.

## Effect on the indicators

Two runs tell the effects apart. Journals with 20 items or more:

| | Items | Citations | Changed by 1% | by 5% | Largest rise | Largest fall |
|---|---:|---:|---:|---:|---:|---:|
| **PCI**, register | 0 | +15,245 | 210 | 41 | +86% | −35% |
| PCI, notices | −16,280 | −2,715 | 341 | 83 | +403% | −5% |
| **Five-year PCI**, register | 0 | +25,318 | 213 | 29 | +64% | −28% |
| Five-year PCI, notices | −23,990 | −5,760 | 285 | 58 | +161% | −4% |
| **PCS**, register | 0 | +83,802 | 350 | 69 | +176% | −34% |
| PCS, notices | −21,766 | −14,231 | 300 | 63 | +336% | −4% |
| **PNCI**, register | 0 | +131,117 | 362 | 81 | +49% | −21% |
| PNCI, notices | −21,562 | −20,281 | 250 | 52 | +32% | −12% |

The register alone gives the totals that phase 5A estimated, exactly. For the place in
the subject category by PNCI, both steps together shift 99% of 80,504 journals by 0.2
points or less, 119 by more than 1 point and 23 by more than 5; 70 change quarter.

A higher value after retractions is no reward: it restores citations made while the work
stood, as PJR-SPEC.md § 7 says. Counts of retractions are not a measure of a journal.

## Shadow AJR 2.0

| | phase 3B (PNCI shadow.1) | shadow.2 of the PNCI | shadow.3 of the PNCI |
|---|---:|---:|---:|
| Mature | 53,659 | 51,929 | 51,928 |
| Transition | 23,616 | 25,346 | 25,346 |
| AJR-E with a score | 198 | 204 | 204 |
| AJR-M with a score | 189 | 183 | 183 |

Rules, points and limits are the same. The conclusions of phase 3B hold: AJR-E 2.0
hardly tells journals apart (122 of 204 get an A+), nine letters are finer than the data
allow, and the 35 points for citation make 64% of the differences in AJR-M (65% before).

## Citation signals

| Year | Assessed | Flagged, phase 5B | Flagged now | New | No longer |
|---|---:|---:|---:|---:|---:|
| 2023 | 35,582 | 1,422 | 1,423 | 3 | 2 |
| 2024 | 34,056 | 1,282 | 1,280 | 1 | 3 |
| 2025 | 33,888 | 1,152 | 1,151 | 0 | 1 |

A signal opens a review and is no finding. The limits were not changed.

## Choices

- **Notices leave the denominator.** They are no research output, and PJR-SPEC.md § 5
  has no line for them. Two tests are needed, since the register alone is wrong for some.
- **In doubt a publication stays an item.** From reading samples, a good part of the 1,916
  that stay are probably notices too, so the effect is rather understated.
- **Citations that sources attach to a notice go with it.** They may be meant for the
  article. Moving them would be a guess for each one, and is left open.

## Checks

- The runs of the step before (indicators) and of phase 3B (AJR) were repeated first and
  gave the same results.
- One bucket of the final run was counted again from single relations with another query:
  1,713,446 cells, none different.
- The changes to the graph add up to the difference of the totals.
- The PCI that the signals derive from their own flows equals the indicator for all
  106,118 journals compared.
- The rules for dates, notices and counting are tested in posi-engine.

## Conflict of interest

None of the 14 Core Collection journals of the operator, Panorama Scholarly Group, and of
the 3 of Asia Technology Research Institute, a publishing partner of POSI, has another
indicator, stage or shadow rating than before the change. The same holds for the other 15
Core Collection journals. No rule reads a publisher.

## Limits

- The register is matched by DOI. 339 flagged publications have none and are not seen.
- Some pairs are registered the wrong way round. 57 publications marked as retracted in
  their title, 48 of them with ten references or more, are named as notices and not as
  retracted; they stay items and their citations count. To be mended in the register.
- Notices were looked for from 2020 on, which covers every window of the indicators and
  signals. The shadow AJR also reads when a journal began. Leaving out all 19,088 older
  candidates too, without looking at their titles, changes no stage and moves the start
  of one journal.
- The benchmark GB-2025-shadow.2 and Citation Ranking 2.0 still rest on PNCI shadow.2.
