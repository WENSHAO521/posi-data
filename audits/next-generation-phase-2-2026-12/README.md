# Next Generation, phase 2: first full run (2026-12-31)

The publication inventory, citation graph and data quality of
[CITATION-GRAPH-0.1](../../CITATION-GRAPH-0.1-SPEC.md), computed from the whole
OpenAlex snapshot of 14 October 2026 (464,765,468 works, every file matching
its record count) and all 94 files of the OpenCitations Index of 8 September
2026 (every file matching its MD5). Nothing here is a published metric.

The data files (about 8 GB) are not in Git. Totals: `graph.json`,
`quality.json`.

## Publication inventory

176,645,871 works in 204,969 journals, of which 166,086 are in the December
corpus. Published 2021 to 2025:

| | Works |
|---|---:|
| All types | 32,653,141 |
| Eligible (articles and reviews) | 29,766,694 |
| with a Crossref DOI | 26,998,751 |
| with a DOI that OpenAlex does not list as Crossref's | 838,462 |
| without a DOI | 1,929,481 |
| Identity unresolved | 1,610,750 |
| Suspected duplicates | 203,911 |
| Retracted | 44,902 |

Check against Crossref's own counts for the same years: of 111,280 journals with
Crossref DOIs, 108,142 have at least 90% of them in the inventory and 952 fewer
than half. 572 have none, 557,785 DOIs together.

Two types are not counted by the published rules, because they did not exist in
OpenAlex when the rules were written: conference papers in journals (549,858)
and data papers (11,306). The specification of the new indicators has to decide.

## Citation graph

Citing works published 2021 to 2026:

| | Relations |
|---|---:|
| Reported by OpenAlex | 1,130,948,920 |
| Reported by OpenCitations, both ends found | 929,067,654 |
| **United, each pair once** | **1,302,092,216** |
| in both sources | 752,228,348 |
| only in OpenAlex | 378,285,003 |
| only in OpenCitations | 171,578,865 |
| starting from a record, not scholarship | 237,969,935 |

Adding the two sources would give 2,060,016,574, 58% too many.

91% of what only OpenCitations has (156,805,402) starts from a record. In a
sample of 4,000, nine in ten were dataset records. Counting them as citations
would have been wrong, so they are kept apart.

Journal works receive 923,683,419 citations from scholarship: 700,815,467 in
both sources, 210,154,338 (22.8%) only in OpenAlex, 12,713,614 (1.4%) only in
OpenCitations. 783,800,807 come from articles and reviews in journals, and
36,532,299 of those (4.7%) from the same journal.

Of the 1,166,806,672 OpenCitations relations read, 191,935,524 are from citing
works outside the years, 40,511,090 have a citing and 5,168,552 a cited record
that finds no work in OpenAlex, and 123,852 are loops. The files hold
2,556,381,540 relations; the dump's page states 2,559,460,009. One file,
counted line by line, agrees with this count.

## Data quality

For the 192,330 journals of the corpus, works published 2021 to 2025 and
citations up to 2025:

| State | Journals |
|---|---:|
| Citations observed | 104,052 |
| Observed zero | 15,772 |
| Citations could not be observed for any work | 7,758 |
| No eligible work in these years | 2,836 |
| No work in these years | 35,668 |
| In no source | 26,244 |

The share of works that is ever cited depends on the identifier: 53% with a
Crossref DOI, 8% with another DOI, 3% without one. Some of this is real, but much
is what the sources can see. Shares of eligible works by language:

| Language | Works | Without DOI | Citations observable |
|---|---:|---:|---:|
| English | 23,463,541 | 4.3% | 95.3% |
| Spanish | 806,130 | 23.5% | 76.3% |
| Portuguese | 783,516 | 19.7% | 80.0% |
| Russian | 381,726 | 14.9% | 84.9% |
| Chinese | 135,061 | 3.8% | 96.1% |
| Thai | 128,384 | 92.5% | 7.5% |
| Japanese | 91,550 | 68.1% | 32.0% |
| Korean | 26,766 | 76.0% | 23.6% |

High observability in Chinese does not mean good coverage: works OpenAlex does
not hold are in no figure here.

## Checks

**Counts** (`validation-counts.json`), 120 random works with Crossref DOIs from
2021 to 2024, half of them with five or more citations. Crossref counts 1,477
citations, the graph 1,443; 54 of 120 agree exactly, rank correlation 0.98.
Crossref's figure is current, the snapshot ends in October. For the 43 works in PubMed,
Europe PMC, which counts only citing works it holds, has 571 where the graph
has 865; rank correlation 0.71, and the graph is lower for 3.

**Relations** (`validation-relations.json`), 60 per kind, looked up in the
reference list the publisher deposited with Crossref:

| | Confirmed | Not in the list | No list deposited |
|---|---:|---:|---:|
| In both sources | 57 | 0 | 3 |
| Only OpenAlex | 44 | 5 | 11 |
| Only OpenCitations | 22 | 12 | 26 |

14 of the 38 OpenCitations relations not confirmed were looked up in
OpenCitations itself: all are there, from sources other than Crossref. Whether
the citing article really holds the reference was not read in the articles.

## Limits

- No check covers citations to works without a DOI.
- Journals without an ISSN in OpenAlex are outside the corpus.
- 240,953 OpenCitations records name more than one OpenAlex work.
- `citation-graph.yml` in posi-engine has not run on GitHub yet. The same
  scripts ran here, on four processors and 16 GB of memory, in about 90 minutes
  without the downloads of OpenCitations.
