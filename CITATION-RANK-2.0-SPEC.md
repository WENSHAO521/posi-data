# CITATION-RANK-2.0: rank, quartile and zone on the global benchmark

**Status: experimental (shadow).** The published Citation Ranking is
CITATION-RANK-1.0 ([POSI-EVAL-1.0](./POSI-EVAL-1.0-SPEC.md) § 5 to 13), and no
published rank, quartile or zone reads this method. Not yet independently
reviewed. The target is the edition of December 2027.

Version: `CITATION-RANK-2.0-shadow.1`. Implementation: posi-engine
`src/ranking2/`, `scripts/ranking2/`. First run and checks:
[audits/next-generation-phase-4c-2026-12](./audits/next-generation-phase-4c-2026-12/README.md).
Run again on PNCI-2.0-shadow.2:
[audits/next-generation-doi-observability-2026-12](./audits/next-generation-doi-observability-2026-12/README.md);
on PNCI-2.0-shadow.3, the current run:
[audits/next-generation-ranking-shadow3-2026-12](./audits/next-generation-ranking-shadow3-2026-12/README.md).

## 1. What changes from 1.0

| | 1.0 | 2.0 |
|---|---|---|
| Indicator, higher first | PNCI-1.0 | PNCI-2.0 ([CITATION-INDICATORS-2.0](./CITATION-INDICATORS-2.0-SPEC.md)) |
| Compared with | cohort rule of POSI-EVAL-1.0 § 9 | a dated snapshot of [GLOBAL-BENCHMARK-1.0](./GLOBAL-BENCHMARK-1.0-SPEC.md) |
| Percentile, quartile limits, ties, zone limits, category sizes | POSI-EVAL-1.0 § 6 to 10 | the same |
| Category that cannot separate its journals | not covered | no ranks (§ 3) |
| Journal without a certain subject | nothing | a position, and a quartile when its subjects agree (§ 4) |
| Uncertainty | none given | a percentile range (§ 5) |

PQF, AJR, PCI and PCS play no part in it.

## 2. Rank, percentile, quartile, zone

Within one PSC category, over all benchmark journals of that category,
provisional ones included:

```
percentile = 100 × (journals below + 0.5 × journals equal, itself included) / N
```

| Percentile | Quartile | | Percentile | Zone |
|---|---|---|---|---|
| 75 or more | Q1 | | 95 or more | 1 |
| 50 to under 75 | Q2 | | 80 to under 95 | 2 |
| 25 to under 50 | Q3 | | 50 to under 80 | 3 |
| under 25 | Q4 | | under 50 | 4 |

- Equal values share rank, percentile, quartile and zone. A tied group is never
  split to fill a quartile, and nothing but the value orders journals. Journals
  without a citation are one such group.
- A provisional journal has a rank, percentile and quartile marked provisional
  and no zone.
- *N* of 50 or more: zones. 30 to 49: provisional zones. 20 to 29: no zones.
  Under 20: no ranks (`category_under_20`).

**A zone is not a second opinion.** It cuts the same percentile at other points
(POSI-ZONES-2.0) and must not be shown as evidence beside the quartile.

## 3. Categories that cannot separate their journals

If one tied group holds more than 25% of a category, one percentile covers more
journals than a quartile does. The category then gives no ranks
(`category_not_separable`). No category meets this now; the largest group holds 9%.

## 4. Journals without a certain subject

A journal that the benchmark leaves out only because its subject is uncertain, or
because no single category describes it, gets a **position** instead of a rank:

1. Its value is placed in each category it publishes in, as if it had joined.
2. If categories holding at least 90% of its publications in the window give the
   same quartile, that quartile is stated. Otherwise none is.

It has no rank, *N* or zone, is not a member and changes nobody's percentile. A
quartile stated this way holds whichever of those categories is the right one. The
category that would suit the journal best is never picked for it.

## 5. Percentile range

The publications of every journal are drawn again with replacement and each
category is ranked again, 200 times, from a fixed seed. The middle 90% of a
journal's percentiles is its `percentile_range`; the share of draws in its
quartile is `quartile_held`. They show how much a rank depends on which
publications are in the window. They are not confidence intervals (those of small
journals are too narrow, CITATION-INDICATORS-2.0 § 6), say nothing about missing
citations, and decide nothing.

## 6. Editions

An edition names its benchmark snapshot and holds the SHA-256 of its inputs and
output. The run stops if the snapshot does not match its manifest or the
indicators are not those it was made from. The same inputs give the same file.

A 2.0 edition must not be joined with 1.0 editions into one series: the change of
method moves journals more than a year does. If both are shown, the movement due to
the method is shown apart from that of the journal.

## 7. To be decided before this comes into force

- Whether positions are published, and how they are told apart from ranks.
- Whether zones stay, as they add no information of their own.
- Whether PNCI excludes a journal's own citations.
- How the percentile range is shown.
- What a journal gets when a large part of its items was retracted. PNCI counts the
  citations made before a retraction, so such a journal can stand in Q1. Proposed: hold
  its quartile and zone until a person has looked at it.
- The citations missing for journals in South-East Asia (CITATION-INDICATORS-2.0 § 7). As
  ranks are relative, they lower these journals and raise all others.
- Independent review.

A hold on single journals under an integrity review is not part of this version.

## 8. Changelog

- **CITATION-RANK-2.0-shadow.1** (2026-12-31): initial version.
