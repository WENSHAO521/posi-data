# Next Generation, phase 4B: the global benchmark population (2026-12-31)

First shadow snapshot of [GLOBAL-BENCHMARK-1.0](../../GLOBAL-BENCHMARK-1.0-SPEC.md),
[GB-2025-shadow.1](../../benchmarks/GB-2025-shadow.1/manifest.json), made from the
registry of 28 December 2026, the citation graph of phase 2, the indicators of
phase 3C and the subjects of phase 4A. **No published ranking, percentile or zone
was changed, and none is computed here.** Not yet independently reviewed.

Files: `validation.json` (every figure below that is not in the snapshot),
`excess.json` (a lookup at Crossref). No journal is named.

## Result

| Population | Journals |
|---|---:|
| Global Journal Registry | 192,330 |
| Active: published eligible items in 2021 to 2024 | 118,606 |
| Evaluation eligible: PNCI-2.0 can be stated | 93,325 |
| **Benchmark** | **58,628** |
| of which provisional | 10,152 |
| Ranking eligible: in a category of 20 or more | 58,588 |

The members published 13.4 million eligible items in the window, cited 80.9
million times. Of 42 categories, 30 have 50 members or more (the smallest of them
105), 6 have 1 to 19 and 6 have none.

| Reason | Leave here | Applies to | Only reason |
|---|---:|---:|---:|
| Identity in conflict or shared | 153 | 153 | 56 |
| In no source used | 16,787 | 16,790 | 1 |
| No eligible item in the window | 56,534 | 56,575 | 18,996 |
| Mostly conference papers, preprints or chapters | 250 | 250 | 106 |
| Under 10 items | 13,929 | 13,931 | 3,499 |
| Citations not observable | 11,090 | 14,584 | 6,446 |
| Inventory incomplete | 260 | 357 | 171 |
| No comparison group | 2 | 65 | 0 |
| Subject unknown | 102 | 28,211 | 102 |
| No single category | 9,515 | 19,769 | 9,515 |
| Subject uncertain | 25,080 | 54,509 | 25,080 |

**Of the journals with a value, 37% have no place because of their subject.** That
is the largest loss among journals that publish, and the first thing to settle
before this comes into force.

## Who is left out

Share of active journals that are in the benchmark: 49% overall.

| | In the benchmark | Left out: few items | not observable | subject |
|---|---:|---:|---:|---:|
| Eastern Europe | 61% | 5% | 5% | 29% |
| Northern, Southern and Western Europe | 61% | 7% | 4% | 28% |
| North America | 52% | 16% | 5% | 27% |
| Latin America and Caribbean | 45% | 7% | 21% | 26% |
| South-East Asia | 45% | 7% | 14% | 34% |
| South Asia | 44% | 16% | 12% | 28% |
| Africa | 42% | 15% | 15% | 28% |
| East Asia | 38% | 31% | 11% | 20% |
| In Japanese | 3% | 67% | 29% | 2% |
| In Thai | 3% | 3% | 91% | 3% |
| DOIs mostly at Crossref | 57% | 9% | 1% | 33% |
| DOIs mostly at another agency | 35% | 33% | 6% | 26% |
| **Mostly without DOI** | **0.2%** | 27% | 72% | 0.3% |
| Publisher with 1,000 journals or more | 67% | 2% | 0.3% | 30% |
| Publisher with one journal | 50% | 12% | 9% | 30% |

- **Journals without DOIs are missing**: 32 of 12,983. No rule asks for a DOI, but
  their citations cannot be seen. Equal rules do not give equal effect here.
- Among journals with 50 items or more, most of them with a DOI, the regions lie
  between 57% and 69%. The rest of the difference in the table comes from size and
  DOIs. South-East Asia is lowest, because the subject of its journals is less
  often certain (40% left out for it, against 30% in Western Europe).
- Journals left out for an uncertain subject have a lower median PNCI (0.21) than
  members (0.26), and those without a single category 0.15. Leaving them out
  raises the bar slightly for the members; it does not flatter them.

## How much the choice of population matters

How far the percentile of a journal that stays moves when the population changes.
Same quarter: share of journals that stay in the same quarter of their category.

| Population | Journals | Median change | 90% move less than | Same quarter |
|---|---:|---:|---:|---:|
| Subjects of medium confidence too | 74,795 | +0.6 | 2.2 | 96% |
| Subjects of any confidence | 83,708 | +0.9 | 3.0 | 95% |
| Several subjects counted by weight | | +1.3 | 3.9 | 93% |
| From 5 items | 60,647 | +0.7 | 1.2 | 98% |
| From 20 items | 54,397 | −1.3 | 2.1 | 96% |
| From 50 items | 40,972 | −4.6 | 8.1 | 83% |
| Standard members only | 48,476 | −2.7 | 3.9 | 91% |
| Coverage from 50% | 59,804 | +0.4 | 0.8 | 98% |
| Coverage from 90% | 57,229 | −0.4 | 0.6 | 99% |
| Any coverage, unseen citations taken as none | 65,074 | +3.5 | 7.3 | 87% |
| Without journals of the United Kingdom | 53,648 | +2.0 | 4.7 | 92% |
| Without journals of the United States | 51,697 | +1.3 | 3.5 | 94% |
| Without journals of Indonesia | 46,969 | −0.2 | 6.4 | 91% |
| Without the largest publisher | 56,504 | +0.4 | 3.1 | 96% |
| Without languages other than English | 42,014 | −4.8 | 8.9 | 82% |
| *Without the lowest quarter* | 43,974 | −12.5 | 22.5 | 50% |

- The limits for coverage and items can move within reason without changing much.
- **Counting only large or only standard members would lower everyone else.** Small
  journals are kept for this reason, as in the published ranking.
- The subject rule decides who gets a rank, not what rank the others get. Whether
  to widen it is therefore a question of how well medium subjects are known (73%
  agree with DOAJ's editors, against 91% for high), not of fairness to members.
- The last row shows what choosing the population would do. Low values cannot
  enter the rule.
- Taking the unseen as uncited would raise members by 3.5. It is a bound, not an
  alternative: a missing citation is not a zero.

**The curated list is not a benchmark.** `corpus/global-benchmark.json` has 2,679
journals in this population. One in the 80th to 90th percentile of the whole
population stands at 53 within that list, and one in the 40th to 50th at 8.

## Against the published ranking of 2026

The journals ranked in the 2026 edition: 50,983.

| | Journals |
|---|---:|
| In the benchmark, same category | 27,785 |
| In the benchmark, another category | 7,836 |
| Out: subject uncertain or no single category | 12,888 |
| Out: citations not observable, few items or incomplete | 1,596 |
| Out: nothing eligible in the window, or mostly other papers | 791 |
| Out: identity | 71 |
| No longer in the registry, or merged with another | 16 |

23,007 journals would join. Putting this into force would thus take the rank from
three in ten ranked journals, most of them because subject classification 1.0 is
stricter. Effects on rank, quartile and zone belong to phase 4C.

## Checks

- Every total was derived again from the journal list; the benchmark and every
  category were also counted by a separate program from the inputs. No difference.
- Built twice, the journal list is the same byte for byte.
- The indicator run was repeated and has the fingerprint recorded in phase 3C.
- Some journals hold more Crossref works than Crossref counts for them. Of 471
  works looked up, none belonged to another journal; the extra ones mostly carry no
  ISSN at Crossref, so Crossref does not count them. No rule was made of it.

## Conflict of interest

Of the Core Collection, one journal is in the benchmark, published by Asia
Technology Research Institute, a publishing partner of POSI. Without it no
percentile moves by as much as 0.1. No journal of the operator, Panorama Scholarly
Group, is in it: 13 of its 14 have no eligible item in the window in the sources
used and one is in no source. The rules do not see who publishes a journal.

## Limits

- One year. How stable membership is from year to year is not known; the citation
  graph does not reach back far enough for a second.
- Indicators other than PNCI have other windows and would have a slightly different
  population.
- 41 groups of members have the same title and publisher under different ISSNs (87
  journals). Some may be one journal counted twice.
- 1,428 active journals have no language and 12,089 no country.
- Subjects have not been reviewed by a person.
- Publication frequency and publishing model, beyond open access, are not in the data.
