# Next Generation, phase 7: every shadow method validated together (2027-01-01)

Old against new, bias by country, language, discipline and size of publisher, and how much
the results depend on choices in the methods. It covers the shadow versions as they stand
after the [register of retractions](../next-generation-retractions-2026-12/README.md) and on
[GB-2025-shadow.3](../../benchmarks/GB-2025-shadow.3/manifest.json). **No published value
was changed.** Not yet independently reviewed. No journal is named.

## Five things to know first

1. **More than half of the known citations to Indonesian-language journals are missing.**
   The graph has 42% of them, and 53% for English-language journals in South-East Asia,
   against 90% in Western Europe. These are 11,542 of the 56,471 benchmark journals. The
   ranking should not come into force before this is mended.
2. **The edition in force is affected more.** It counts citations from reference lists
   deposited at Crossref. OpenCitations, which builds on these lists, has 21% of the known
   citations to Indonesian-language journals and 82% of those in Western Europe. The new
   methods are an improvement: journals in Indonesia rise by 11.5 points.
3. **Language and size of publisher go with the largest gaps**, and both remain when
   field, region, size, age and access are held still. No choice in the formula that was
   tried removes them.
4. **No rule reads a country, language or publisher.** The gaps come from the data and
   from how research is cited. Which part is unfair cannot be told from citations alone.
5. **The operator's journals do far better where websites are read**, and are in no
   citation ranking, old or new.

## Is each method ready?

| Method | Against the one in force | Main finding | Recommended |
|---|---|---|---|
| PCI 2.0 | Rank correlation 0.99 (980 journals) | Measures the same | After missing citations are mended |
| PCS 2.0 | 0.89; 69% keep their quarter | Same gaps as PNCI | Beside PCS 1.0, as decided |
| PNCI 2.0 | 0.87 with categories; see below | Missing citations in South-East Asia | **Not yet** |
| Subjects 1.0 | Of the journals ranked in 2026, 57% keep their category, 16% get another, 27% none that is certain | 28% of active journals get no rank for it | After human review |
| Benchmark 1.0 | 42% of active journals ranked before, 48% now | Gains in Eastern Europe, Arabic, Russian | With PNCI |
| Citation Ranking 2.0 | 66% keep their quartile | Inherits PNCI | **Not yet** |
| Zones | Unchanged | Add no information | Decide if they stay |
| AJR-E 2.0 | 0.85 (10 journals) | Hardly separates journals | **Not as a score** |
| AJR-M 2.0 | None rated with 1.2 | Inherits PNCI; 35 points act like 65% | Test further |
| PQF 2.0 | 0.04 with the pre-screen | Sites in some languages are read badly | Not before human checks |
| Citation signals | New | Flags small languages far more often | For review by a person only |

Rows without a file here are from phases
[3A](../next-generation-phase-3a-2026-12/README.md),
[3B](../next-generation-phase-3b-2026-12/README.md),
[3C](../next-generation-phase-3c-2026-12/README.md) and
[4B](../next-generation-phase-4b-2026-12/README.md).

## Are citations found equally well?

17,740 articles of benchmark journals, all with a DOI at Crossref, were drawn by language
and region. Semantic Scholar (used with thanks; only totals are kept) named the works that
cite them. File: `recall-by-group.json`.

| Journals | Citations checked | In the graph (95% range) | Of it in OpenCitations | Citing article has a reference list in the data |
|---|---:|---:|---:|---:|
| English, Western Europe | 3,389 | 90% (88 to 92) | 82% | 92% |
| English, North America | 2,130 | 89% (86 to 92) | 82% | 94% |
| Turkish | 600 | 93% (91 to 95) | 90% | 96% |
| German | 190 | 86% (79 to 92) | 82% | 94% |
| English, South Asia | 873 | 81% (76 to 86) | 67% | 84% |
| English, Africa | 834 | 78% (73 to 82) | 62% | 84% |
| French | 278 | 77% (70 to 83) | 64% | 87% |
| Portuguese | 312 | 70% (55 to 83) | 61% | 90% |
| Spanish | 450 | 68% (56 to 78) | 60% | 85% |
| **English, South-East Asia** | 1,352 | **53%** (46 to 59) | 32% | 56% |
| **Indonesian** | 1,138 | **42%** (38 to 46) | 21% | 44% |

- **The cause is the citing side.** Journals in the region cite each other, and more than
  half of the citing articles have no reference list in the data. Where there is one, 85%
  to 87% of the citations are found.
- **The missing citations are real.** For 60 of them the page of the citing article was
  opened. 34 pages print a reference list, and 32 of these name the cited article. The
  title of another article of the sample was on none (`missing-citations.json`).
- **The method does not see this.** CITATION-INDICATORS-2.0 § 5 asks whether citations are
  found at least 75% as well as at Crossref, by kind of DOI. By language these two groups
  reach 47% and 59%. Spanish stands at 75%, Croatian and Portuguese just above.
- **Found equally well**, Indonesian-language journals would stand at 59 instead of 48 on
  average and South-East Asia at 59 instead of 51. Western Europe would fall by 2 points and
  Turkish-language journals by 8. One in seven ranked journals would have another quartile.
  This multiplies each value by a group average, so it shows the size of the problem and is
  no correction.
- **There is no short cut by rule.** The share of a journal's own articles with a reference
  list names no language. It does not find the problem: where it is 90% or more, recall is
  57% in South-East Asia and 90% elsewhere.
- Semantic Scholar has errors and gaps of its own. Where a citing article's references are
  known, up to 15% of its relations to these journals are not in them. Even if all of those
  were wrong, Indonesian would reach about 53% of Western Europe.

## Old against new

35,188 journals ranked in both editions, each ranked among these journals only, so that the
average is 50 both times. File: `old-and-new.json`.

| | Journals | Edition of 2026 | New | Change (95% range) |
|---|---:|---:|---:|---:|
| Indonesia | 6,145 | 36.2 | 47.7 | +11.5 (10.8 to 12.1) |
| United Kingdom | 3,829 | 73.8 | 72.3 | −1.5 (−4.3 to −0.2) |
| United States | 5,060 | 62.0 | 60.1 | −1.9 (−3.1 to −1.0) |
| India | 1,211 | 39.9 | 36.1 | −3.8 (−5.2 to −2.7) |
| Brazil | 1,424 | 31.5 | 27.6 | −3.9 (−4.7 to −3.2) |
| Türkiye | 810 | 59.2 | 52.4 | −6.7 (−7.7 to −5.8) |
| In English | 27,054 | 55.2 | 54.6 | −0.6 (−1.1 to −0.3) |
| In French | 525 | 33.9 | 27.9 | −6.1 (−7.9 to −4.2) |
| In German | 531 | 29.4 | 23.8 | −5.6 (−8.6 to −3.8) |
| Publisher with 1,000 journals or more | 6,173 | 75.9 | 75.3 | −0.5 (−1.1 to −0.1) |
| Publisher with one journal | 4,413 | 39.8 | 37.4 | −2.4 (−2.8 to −2.0) |

- **A rank is relative: the rise of Indonesia takes 2.4 points from the average journal
  elsewhere.** Only what goes beyond that is a change of its own. Türkiye loses most
  because its citations were visible before and those of others now are as well.
- **Gaps narrow a little.** Country goes with 24% of the differences in rank before and 21%
  now; region 17% and 14%; language 13% and 12%; size of publisher 20% and 20%.
- **More journals have a place**, 48% of those active instead of 42%: Eastern Europe 61%
  (41%), Arabic 54% (4%), Russian 51% (17%). Publishers with 1,000 journals or more fall
  from 78% to 67%, for uncertain subjects. Thai (1%) and Japanese (3%) remain nearly absent,
  as most of these works have no DOI or the journals few items (`coverage.json`).

## The gaps in the shadow ranking

56,432 ranked journals; 50 is the average. "Held still" compares journals alike in region,
language, category, size, age, access, kind of DOI and size of publisher. Ranges come from
drawing publishers again. File: `gaps.json`.

| | Journals | Mean | Q1 | Q4 | Distance from average, held still |
|---|---:|---:|---:|---:|---:|
| **Region** | | | | | |
| Western Europe | 13,584 | 62 | 43% | 16% | +6 (5 to 8) |
| North America | 7,449 | 60 | 40% | 15% | +4 (2 to 6) |
| South-East Asia | 11,589 | 51 | 22% | 19% | +3 (1 to 4) |
| East Asia | 2,235 | 43 | 22% | 39% | −6 (−9 to −4) |
| Eastern Europe | 5,719 | 40 | 9% | 31% | −10 (−11 to −8) |
| South Asia | 3,014 | 39 | 9% | 32% | −9 (−12 to −7) |
| Africa | 1,387 | 36 | 11% | 43% | −8 (−12 to −4) |
| Latin America and Caribbean | 4,387 | 36 | 7% | 38% | −3 (−4 to −1) |
| **Language** | | | | | |
| Turkish | 845 | 61 | 24% | 4% | +17 (14 to 19) |
| English | 40,220 | 55 | 31% | 19% | +5 (4 to 5) |
| Indonesian | 4,558 | 48 | 16% | 22% | +1 (0 to 2) |
| Spanish | 2,983 | 43 | 11% | 28% | −10 (−12 to −7) |
| French | 1,065 | 30 | 3% | 47% | −28 (−31 to −23) |
| Portuguese | 2,074 | 28 | 3% | 51% | −21 (−23 to −19) |
| German | 818 | 26 | 3% | 58% | −32 (−35 to −27) |
| Arabic | 548 | 10 | 1% | 92% | −40 (−42 to −33) |
| **Journals of the publisher** | | | | | |
| 1,000 or more | 7,403 | 78 | 68% | 4% | +20 (18 to 24) |
| 100 to 999 | 9,575 | 54 | 31% | 22% | +3 (−1 to 5) |
| 10 to 99 | 20,167 | 46 | 18% | 26% | −3 (−6 to −1) |
| 2 to 9 | 11,234 | 43 | 15% | 31% | −4 (−7 to −2) |
| 1 | 7,810 | 39 | 12% | 37% | −8 (−10 to −5) |

All of this together explains 42% of the differences between journals. Region and language
overlap, so a journal in German from Germany has both distances.

**Language.** In 12,715 journals that publish in English and another language, articles of
the same journal, year and type were compared (`language-inside-journals.json`). Against
the English ones, those in Portuguese reach 72% of the normalized citations, in Spanish
81%, French 51%, German 40%, Arabic 24%; in Indonesian 122% and Turkish 118%. So much of
the gap belongs to the language and not to the journal. Missing citations explain little of
it in German, where 86% are found. Authors may also send different work to different
languages, which this cannot rule out.

**Size of publisher.** Citations of large publishers are found somewhat better (92% against
81% for single journals, in English). That is too little for a distance of 28 points. Large
publishers choose and buy journals that are cited, so the gap is no proof of unfairness.
Without the five largest publishers the distance between English and other languages falls
from 18 to 15 points.

**Access.** Journals in DOAJ stand 10 points above average with the rest held still. DOAJ
selects its journals, so this cannot be read as an effect of open access.

## Disciplines

Percentiles are made inside each category, so no category can be favoured. Disciplines
inside one can (`disciplines.json`): of 107 with 50 journals or more, 7 stand clearly
outside 40 to 60. High: immunology 79, neurosciences 76, biochemistry 75, cognitive
psychology 74, psychiatry 68, archaeology 66. Low: literature 35 (1,668 journals, 5% in Q1). Ranked within its
discipline instead, 81% of journals keep their quartile. Journals in literature should be
shown their discipline beside the category.

Quartiles hold least well in the arts (36% in nine of ten redraws), history (42%) and
philosophy (46%), and best in chemistry (79%). The distance of other languages to English is
largest in the sciences (chemistry −46, mechanical engineering −39) and smallest in history
(−8).

## Sensitivity

The same journals, one choice changed at a time (`sensitivity.json`).

| Change | Rank correlation | Same quartile | Other languages against English |
|---|---:|---:|---:|
| As specified | | | −18.0 |
| Every citing work, not journals only | 0.991 | 92% | −18.7 |
| Only citations OpenCitations has | 0.958 | 82% | −18.4 |
| Without self-citations | 0.989 | 92% | −18.0 |
| Mean of logarithms | 0.994 | 93% | −18.0 |
| Each item capped at 5 times the expected | 0.996 | 97% | −18.0 |
| Share of items cited | 0.941 | 76% | −17.6 |
| PCI, five-year PCI, PCS instead | 0.926 to 0.952 | 75% to 79% | −17.6 to −19.1 |
| Standard members only | 0.999 | 92% | −18.6 |
| Uncertain subjects as members | 0.999 | 95% | −17.8 |
| Without the five largest publishers | 0.993 | 85% | −14.5 |
| Journals from 200 items only | 0.943 | 53% | −27.6 |
| **If citations were found equally well** | 0.984 | 87% | **−14.0** |

- **Formulas matter little for the gaps, data matter more.** Without the citations only
  OpenAlex reports, Indonesian-language journals fall from 48 to 40.
- **That source does not look worse there.** Semantic Scholar also knows 48% of these
  citations for Indonesian (other citations: 57%) and 58% for Western Europe (86%). For
  Ukrainian (8%), Russian (15%) and Portuguese (16%) the share is low. Only 48 to 65
  citations each were seen, so they should be checked before the next version.
- A limit of 200 items would make the gaps larger. Small journals should stay.

## Ratings that read websites

Small samples (`ratings.json`); differences under about 10 points mean nothing.

- **Who can be read.** In the PQF sample and the Core Collection, 81% of English sites
  were read, none of 14 Persian, 1 of 10 Arabic and 3 of 10 Russian. Of publishers with
  1,000 journals or more, 2 of 11. An unread site gives no result, so these journals are
  absent and not low.
- **Chinese.** None of 20 sites read is eligible, and 7 of 24 criteria are found on average
  against 17 in English. Phase 3A left most of them open. Whether the sites lack the
  statements or the wording is not recognized needs a reader of Chinese.
- **AJR-E 2.0** medians: English 96, Portuguese 82, Spanish 80, French 54 (7 journals).
  **AJR-M 2.0:** Spanish 82, English 80, Polish and Portuguese 69.

## Citation signals

1,151 of 33,888 journals assessed for 2025 are flagged. Compared with journals of the same
category and number of citations (`signals.json`), flags are 3 times as frequent in South
Korea, Ukraine, Japan and Russia, 7 times in the smallest languages together, and 1.6 times
for publishers with one journal; for those with 1,000 or more 0.4 times. A small circle of
journals cites itself for want of others. **A flag must stay a reason to look, never a
penalty**, and the reviewer should see these rates.

## Conflict of interest

Panorama Scholarly Group operates POSI and publishes 14 of the 32 Core Collection journals.
Asia Technology Research Institute, a publishing partner, has 3.

| | Operator (14) | Partner (3) | Others in the Core (15) | Random sample |
|---|---:|---:|---:|---:|
| Ranked in the edition of 2026 | 0 | 2, both in Q1 | 5, one in Q1 | |
| Ranked in the shadow edition | 0 | 0 | 0 | |
| Some PCI, PCS or PNCI 2.0 | 5 | 2 | 10 | |
| PQF 2.0: eligible, of the sites read | 13 of 13 | none read | 2 of 15 | 59% of 193 |
| PQF 2.0: criteria found, average | 23.6 | | 10.9 | 15.5 |
| AJR-E 2.0: mean (journals) | 97.6 (5) | | 72.6 (6) | 87.3 (193) |

- **The partner's two ranked journals lose their rank**, because too few of their items can
  be observed by the rule on DOIs that applies to all. The five others lose theirs because
  they have no item in the new window, which ends in 2024.
- The citation methods give the operator nothing: none of its journals is ranked before or
  after. In 2026 they had too few items or no certain subject; in the new window they have
  none.
- **The methods that read websites favour whoever knows the criteria**, and the operator
  does. Its journals meet nearly every criterion, where a random journal meets two in
  three. The statements are really there, but they say how a journal presents itself and
  not how it works. This is the strongest reason for an independent review of PQF and AJR-E,
  and against a score made from statements alone.

## Proposals, none applied

1. **Get the missing reference lists** of citing articles in South-East Asia, for example
   from journal websites, and measure again. Until citations are found there at least 75% as
   well as elsewhere, PNCI 2.0 and the ranking stay shadow.
2. **Measure recall by language and region with every new graph**, not only by kind of DOI,
   and publish it with the edition.
3. **No bonus for a language or country.** A journal's place among journals of its own
   language can be shown beside its rank, as information.
4. **Say in the edition in force** that it misses most citations to Indonesian journals. The
   sentence is part of the pull request with this report.
5. AJR-E 2.0 without a total; signals for review only; a reader of Chinese, Persian, Arabic
   and Russian before PQF 2.0 is used.

## Checks

- The indicators were computed again from the citation graph and are the file of the
  retraction audit, byte for byte (SHA-256 `a1b815ef…`).
- Every analysis of the shadow results was made twice with the same result.
- The changes by country and the distances held still were computed again in another
  language with a standard statistics package. No difference.
- Expected citations and percentiles made again from the unchanged counts give every
  percentile of the ranking.
- The functions for groups, ranges and adjusted distances are tested in posi-engine.

## Limits

- Citations known to Semantic Scholar are the yardstick. What neither it nor the graph sees
  stays unseen, above all in Arabic, Japanese, Korean and Thai. Arabic had too few
  citations for a result.
- A distance held still is not a cause. Size, access and publisher may themselves be effects
  of what is measured.
- Country is where the publisher or the ISSN is registered, not where authors work, and is
  unknown for 4,510 ranked journals.
- One metric year, one graph, one day of measurement.
- Agreement between old and new shows continuity, not validity. No expert judgement of
  journals was available to compare with.
