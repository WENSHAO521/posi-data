# Next Generation, phase 4C: parallel ranking and its stability (2026-12-31)

First shadow run of [CITATION-RANK-2.0](../../CITATION-RANK-2.0-SPEC.md) for metric
year 2025, over the benchmark snapshot
[GB-2025-shadow.1](../../benchmarks/GB-2025-shadow.1/manifest.json). **No published
rank, quartile or zone was changed.** Not yet independently reviewed. Results of
single journals are not published, and none is named here.

Files: `summary.json` (the run), `validation.json` (every comparison below).

## Result

| | Journals |
|---|---:|
| Ranked | 58,588, in 30 categories |
| of which provisional | 10,146 |
| In a category of under 20, not ranked | 40, in 6 categories |
| Position only, because the subject is uncertain | 34,595 |
| of which with a quartile | 17,527 |

## Four things to know first

1. **Changing the method moves journals more than a year does.** 64% of the
   journals ranked in both editions keep their quartile. One year apart, by the
   new method, 77% do.
2. **Most ranks are less exact than they look.** For 55% of the journals the
   quartile holds in nine of ten redraws of their publications; for those with 20
   to 49 items, 37%.
3. **Half of the journals without a certain subject can still be given a
   quartile**, because all their likely categories agree on it.
4. **Journals whose DOIs are mostly registered outside Crossref stand 28
   percentile points lower** (median) than comparable Crossref journals, and part
   or all of this looks like citations that the sources miss. It should be settled
   before anything of this comes into force.

## Against the published ranking of 2026

Of its 50,983 ranked journals, 35,598 are ranked again, 12,884 have a position
only (6,618 of them with a quartile) and 2,501 have neither. So 83% still have a
quartile; without positions it would be 70%.

One change at a time, always the 35,598 journals ranked in both:

| Step | Median shift | 90% shift less than | Same quartile | Two quartiles or more | Same zone |
|---|---:|---:|---:|---:|---:|
| Only the journals in both | 0.9 | 5.3 | 93% | 0% | 95% |
| **PNCI-2.0 for PNCI-1.0** | 5.9 | 23.5 | 69% | 3.1% | 78% |
| New subject categories | 1.1 | 7.7 | 90% | 0.1% | 92% |
| The whole benchmark | 5.4 | 10.2 | 79% | 0% | 85% |
| **All together** | 7.3 | 26.3 | 64% | 4.2% | 71% |

"Same zone", here and below, counts only journals that have a zone (30,731 of the
35,598 have one in both editions); provisional journals have none.

The new indicator, that is new citation data and a new window (phase 3C), does most
of it. The last step mostly raises journals (median +5.4), because the journals
that join tend to have lower values.

Quartile in the published edition (rows) and here (columns):

| | Q1 | Q2 | Q3 | Q4 |
|---|---:|---:|---:|---:|
| Q1 | 8,123 | 1,170 | 131 | 18 |
| Q2 | 2,274 | 5,263 | 1,499 | 187 |
| Q3 | 471 | 2,608 | 4,476 | 1,182 |
| Q4 | 97 | 598 | 2,517 | 4,984 |

## Real change or chance?

The same method throughout, in fixed categories, with at least 10 items on both
sides.

| | Journals | Rank correlation | Median shift | Same quartile | Two or more | Same zone |
|---|---:|---:|---:|---:|---:|---:|
| One year apart (three-year windows, two years shared) | 52,538 | 0.938 | 4.0 | 77% | 1.1% | 84% |
| Two years apart, no publication in common | 45,569 | 0.813 | 8.0 | 62% | 5.7% | 72% |
| *The same two years, publications split at random* | 43,272 | 0.880 | 5.9 | 69% | 2.9% | 78% |
| From 200 items: one year apart | 13,151 | 0.979 | 2.3 | 87% | 0.3% | 90% |
| From 200 items: two years apart | 12,947 | 0.926 | 4.8 | 76% | 1.6% | 81% |
| *From 200 items: split at random* | 13,131 | 0.962 | 3.4 | 82% | 0.4% | 86% |

In the split nothing has changed about the journals, yet three in ten change
quartile. Halves are smaller than whole windows, so this overstates the noise of
the two-year comparison; still, **a move of one quartile between two editions is
often chance**, above all in small journals. The windows are shorter than the four
years of PNCI because the graph has no citing works before 2021. PNCI itself should
be steadier than this.

| Items | Journals | Median width of the percentile range | Quartile held in 90% of draws |
|---|---:|---:|---:|
| 10 to 19 | 4,230 | 27 | 40% |
| 20 to 49 | 13,416 | 23 | 37% |
| 50 to 199 | 27,705 | 15 | 54% |
| 200 to 999 | 11,180 | 6 | 80% |
| 1,000 or more | 2,057 | 3 | 93% |

Q1 (77%) and Q4 (68%) hold better than Q2 (42%) and Q3 (33%), which have a limit on
either side. The smallest band does no worse than the next because many of its
journals are far down.

## Sensitivity of the ranks

| Change | Median shift | 90% less than | Same quartile | Same zone |
|---|---:|---:|---:|---:|
| Best, or worst, rank of a tied group instead of the middle | 0.0 | 0.0 | 100% | 100% |
| Standard members only | 2.7 | 3.9 | 91% | 94% |
| Medium subjects as members | 0.8 | 2.2 | 96% | 97% |
| Every leading category as members | 1.1 | 3.0 | 95% | 96% |
| Without journals of the United States | 1.3 | 3.5 | 94% | 95% |
| Without journals of the United Kingdom | 2.0 | 4.7 | 92% | 92% |
| Without journals of Indonesia | 1.1 | 6.4 | 91% | 93% |
| A random half of the members | 0.4 | 1.3 | 98% | 98% |
| Unseen citations estimated from the seen | 0.1 | 0.3 | 99% | 100% |
| the 1,397 journals under 90% coverage alone | 2.9 | 6.1 | 88% | none has a zone |
| Without a journal's own citations | 1.3 | 3.7 | 92% | 95% |

100% is rounded. More on the population is in
[phase 4B](../next-generation-phase-4b-2026-12/README.md).

- **Ties hardly matter.** 3,244 journals share a value, 2,457 of them because they
  have no citation. These are at most 9% of a category (Arts), far within Q4.
- **Self-citations** decide little overall, but 47 journals would fall from Q1 to
  Q3 or Q4 without them. That is a question for phase 5B, not a finding against
  them.

**How large must a category be?** Journals of large categories, each placed among
*N* − 1 others drawn at random:

| N | Median shift | 90% less than | Same quartile | Same zone |
|---:|---:|---:|---:|---:|
| 20 | 5.3 | 15.2 | 76% | 81% |
| 30 | 4.3 | 12.0 | 82% | 83% |
| 50 | 3.4 | 9.6 | 85% | 87% |
| 100 | 2.4 | 6.8 | 89% | 90% |
| 200 | 1.8 | 4.9 | 93% | 94% |

At 20, one quartile in four depends on who happens to be in the category. The limit
stays because no category has between 20 and 104 members now; one that falls there
should be looked at again.

## Journals without a certain subject

| | Journals | With a quartile (90% agree) | at 80% | at 100% |
|---|---:|---:|---:|---:|
| Medium confidence | 16,167 | 55% | 69% | 20% |
| Low confidence | 8,913 | 53% | 66% | 18% |
| No single category | 9,515 | 40% | 55% | 14% |

Quartiles stated: Q1 4,405, Q2 2,801, Q3 2,704, Q4 7,617. **The outer quartiles are
over-represented by construction**, as a journal in the middle more easily falls on
two sides of a limit. These numbers must not be read as the standing of
interdisciplinary journals.

Between the categories that hold a tenth or more of its publications, a journal's
percentile differs by 8 points (median) and by up to 18 for nine in ten. Even for
members the choice matters: in their second category 24% of the 9,285 that have
one would have another quartile.

Whether a stated quartile is right cannot be checked without journals whose subject
a person has settled. The rule only ensures that it does not depend on the choice.

## DOIs registered outside Crossref

| | Crossref | Other agency |
|---|---:|---:|
| Ranked journals, by who registers most of their DOIs | 56,454 | 2,054 |
| of these without any citation | 3.5% | 24% |
| in Q1 / in Q4 | 26% / 23% | 3% / 71% |
| Items with a DOI, 2021 to 2024 | 20,647,740 | 572,479 |
| of these cited at least once | 62% | 12% |
| Citations that only OpenAlex reports | 11% | 79% |

Compared with Crossref journals of the same country, language, category and size,
1,470 such journals stand 28 points lower (median; mean 26). Phase 3C counts any item
with a DOI as observable. OpenCitations contributes little for these DOIs, so
probably many of their citations are missed and shown as zeros. **How much is
missing data and how much a real difference is not known.** No correction was made: a
penalty or bonus by agency would break the neutrality this method must keep. What is
needed is a measured observability for such items in CITATION-INDICATORS-2.0, and a
new benchmark snapshot after it.

**Journals mostly without DOIs** remain nearly absent, as in phase 4B: 72% of those
that publish have too few items whose citations can be observed. Ranking cannot mend
that, and nothing was estimated for them.

## Zones

Zones use the same percentile as quartiles, so they add no information. A candidate
with a logic of its own was tried: the zone that a journal keeps at the lower end of
its percentile range. It would leave 1,771 of 2,647 journals in zone 1, and favours
size: of journals with 20 to 49 items the share in zone 1 falls from 1.9% to 0.8%, of
those with 1,000 or more from 18.8% to 16.5%. It was not adopted. POSI-ZONES-2.0 is
kept unchanged, and the percentile range is given instead.

## Who stands where

Share of ranked journals in Q1 and Q4; 25% each if a group were like the whole.

| | Journals | Q1 | Q4 |
|---|---:|---:|---:|
| Northern, Southern and Western Europe | 13,963 | 42% | 17% |
| North America | 7,549 | 40% | 15% |
| East Asia | 2,247 | 22% | 38% |
| South-East Asia | 12,585 | 22% | 21% |
| Africa | 1,522 | 10% | 44% |
| South Asia | 3,127 | 9% | 33% |
| Eastern Europe | 5,777 | 9% | 29% |
| Latin America and Caribbean | 4,558 | 8% | 37% |
| In English | 41,541 | 31% | 19% |
| In Portuguese | 2,174 | 3% | 50% |
| In German | 895 | 3% | 59% |
| In Arabic | 564 | 1% | 91% |

Expected citations do not take account of language, and the sources see fewer
citations in some languages. These gaps are described, not explained; the bias
analysis of phase 7 has to.

## Checks

- Percentiles and quartiles of all 58,588 journals were counted again in SQL. No
  difference.
- The indicator run was repeated and is the file the snapshot names.
- The ranking was built twice, redraws included, with the same SHA-256.
- Tests cover limits, ties, small and inseparable categories, zones, positions, input
  order and missing values. Records whose publisher, title or country may not be read
  are ranked without error.

## Conflict of interest

None of the 14 Core Collection journals of the operator, Panorama Scholarly Group,
is ranked or has a position. Of the 3 of Asia Technology Research Institute, a
publishing partner of POSI, one is ranked provisionally and one has a position. Of
the 15 others none is ranked. Leaving the Core Collection out changes no quartile
or zone.

## Limits

- One edition. Stability over time comes from shorter windows of the same data.
- Everything rests on PNCI-2.0 and subject classification 1.0, both shadows that no
  independent person has reviewed.
- The percentile range does not include errors of subject or of missing citations.
- Agreement with the published edition shows continuity, not validity.
