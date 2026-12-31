# Next Generation, phase 5B: signals of unusual citation (2026-12-31)

First shadow run of [CITATION-INTEGRITY-1.0](../../CITATION-INTEGRITY-1.0-SPEC.md)
for metric years 2023 to 2025 on the citation graph of phase 2. **No published
value was changed and no journal was judged.** Not yet independently reviewed.
Flagged journals are not named here.

Files: `summary.json` (the run), `validation.json` (the checks).

## Result

Of 175,540 corpus journals in the graph:

| Metric year | Assessed | Flagged | Self-citation | One source | Reciprocal | Sudden rise |
|---|---:|---:|---:|---:|---:|---:|
| 2023 | 35,581 | 1,422 (4.0%) | 673 | 691 | 39 | 141 |
| 2024 | 34,055 | 1,282 (3.8%) | 605 | 627 | 25 | 80 |
| 2025 | 33,888 | 1,152 (3.4%) | 576 | 542 | 41 | 53 |

- In 2025, 469 of the flags have high priority. 231 journals are flagged in all
  three years. About 40% of the journals flagged in one year are flagged again in
  the next, among those assessed in both.
- **Most sudden rises are not signals.** 772 journals more than doubled in 2025
  beyond their category and chance; 663 rises were broad and 53 had a narrow origin.
- **For 9,583 assessed journals in 2025 self-citation cannot be seen**, because
  under half of their own articles have a reference in the data (4,999 in 2023).
  Recent reference lists are still being filled in.

## Compared with impact factors withheld elsewhere

Clarivate names journals whose impact factor it withholds for self-citation or
citation stacking. The names were not an input. Of 45 for data years 2023 to 2025,
44 could be identified.

| Data year | Listed | Assessed here | Flagged | Other journals flagged | Same size, flagged |
|---|---:|---:|---:|---:|---:|
| 2023 | 16 | 16 | 8 | 4.0% | 2.7% |
| 2024 | 20 | 18 | 12 | 3.7% | 3.3% |
| 2025 | 8 | 5 | 5 | 3.4% | 4.3% |

25 of 39 are flagged where about one would be by chance. Of the other 14:

- Two have no visible reference lists, and are marked as such.
- Five are over 30% or 15%, but not with the interval or the category limit.
- Seven are under both. Three of these have over 10,000 citations; what
  concerned Clarivate there is a few percent of the total.

In none of the four journals listed for stacking in 2025 does the main source get
citations back. **A rule that asks for reciprocity finds none of them**, so one
direction is enough.

**How far this counts.** The self-citation limit of 30% and the share of 15% are
older than this work. The interval, the category limit, the fivefold condition and
the priority rule were set while the listed journals' figures were in view. The
comparison is therefore not a blind test. The next list, in mid-2027, can be one.

## Checks

- **Same counts as PCI-2.0.** Items, citations and self-citations for 2025 equal
  those of phase 3C, built another way, for all 106,118 journals.
- **Citations looked up at Crossref.** One citation behind each of 120 signals of
  2025: 111 are in the deposited reference list, 1 is not, 8 have no list.
- **Repeat.** Two runs give identical files.
- **Tests.** Every rule and count is tested on small made-up cases in posi-engine.

## Sensitivity (metric year 2025)

| Change | Flagged | Listed journals flagged, of 39 |
|---|---:|---:|
| As specified | 1,152 | 25 |
| Self-citation limit 25% / 40% | 1,219 / 947 | 26 / 21 |
| No category limit (30% for all) | 1,337 | 26 |
| Source share 10% / 25% | 1,537 / 826 | 28 / 25 |
| Fivefold condition off / twentyfold | 1,155 / 1,100 | 25 / 25 |
| Rise 1.5 / 3 times | 1,171 / 1,139 | 26 / 25 |
| Shares instead of interval ends, any rise over the limit | 1,969 | 30 |

The fivefold condition does almost nothing. It is kept for journals that dominate
a category, and should be dropped or replaced before the method comes into force.

## What the flags look like

40 journals flagged for one source were read by the AI system that wrote the method,
by title and figures only. For 10 an ordinary reason is visible from that alone: the main
journal of the same field, another edition, one journal under two records, a digest
of case reports. Priority helps, but not always: an edition and a double record are
high. **No misconduct was looked for or found.** The other 30 need a person.

## Who is flagged

| Group (2025) | Flagged | Self-citation not observable |
|---|---:|---:|
| 20 to 49 citations | 3.6% | 47% |
| 50 to 99 | 4.6% | 32% |
| 100 to 499 | 3.4% | 16% |
| 500 to 1,999 | 1.9% | 8% |
| 2,000 and more | 1.8% | 4% |
| English | 3.0% | 26% |
| Indonesian | 3.1% | 70% |
| Russian | 20% | 49% |
| Ukrainian | 13% | 57% |
| German | 8.1% | 22% |
| Physics (P1.03) | 16% | 10% |

- Languages with few journals cite within a small circle, so a flag says less there.
  A limit by language would excuse real cases as well. It is not applied, and the
  reviewer should know it.
- In physics a few very large journals give much of every other journal's citations.

## Citations placed on the wrong work

Phase 3C found book citations placed on book reviews. Such a rise comes from many
journals, so it is broad and raises no flag. Among journals whose citations are
mostly from one database, 104 had a sudden rise in 2023: 79 broad, 4 from one
article, 5 with newly visible references, 16 with a narrow origin. Those 16 were flagged with the note to
check the data first. In 2025 there was none.

## Related parties

None of the 32 Core Collection journals can be assessed: each has fewer than 20
citations in the window. That holds for the 14 of the operator, the 3 of
the partner and the 15 others alike. It is not a clean result for any of them.

## Limits

- At least a quarter of the flags for one source have an ordinary reason. The share
  of justified flags is unknown.
- The compared list covers Clarivate's journals only, by rules it does not publish.
- Sources for the list: [Clarivate](https://journalcitationreports.zendesk.com/hc/en-gb/articles/28351398819089-Title-Suppressions),
  Retraction Watch for [2024](https://retractionwatch.com/2025/06/18/clarivate-impact-factor-suppression-list-2025-self-citation-stacking/)
  and [2023](https://retractionwatch.com/2024/06/27/seventeen-journals-lose-impact-factors-for-suspected-citation-manipulation) data.
  That one direction matters more than reciprocity was also found by
  [an audit on open citation data](https://arxiv.org/pdf/2611.10471).
