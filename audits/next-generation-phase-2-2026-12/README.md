# Next Generation, phase 2: first full run (2026-12-31)

The publication inventory, citation graph and data quality of
[CITATION-GRAPH-0.1](../../CITATION-GRAPH-0.1-SPEC.md), computed from the whole
OpenAlex snapshot of 14 October 2026 (464,765,468 works, every file matching
its record count) and all 94 files of the OpenCitations Index of 8 September
2026 (every file matching its MD5). Nothing here is a published metric.

The data files (about 8 GB) are not in Git. Totals: `graph.json`,
`quality.json`.

## Publication inventory

178,516,856 works in 205,209 journals, of which 166,326 are in the December
corpus. Published 2021 to 2025:

| | Works |
|---|---:|
| All types | 33,373,682 |
| Eligible (articles and reviews) | 29,784,161 |
| with a Crossref DOI | 27,014,643 |
| with a DOI that OpenAlex does not list as Crossref's | 838,487 |
| without a DOI | 1,931,031 |
| Identity unresolved | 1,612,200 |
| Suspected duplicates | 203,940 |
| Retracted | 44,906 |

Check against Crossref's own counts for the same years: of 111,280 journals with
Crossref DOIs, 108,278 have at least 90% of them in the inventory and 814 fewer
than half. 433 have none, 355,964 DOIs together.

Two types are not counted by the published rules, because they did not exist in
OpenAlex when the rules were written: conference papers in journals (660,129)
and data papers (11,306). The specification of the new indicators has to decide.

## Citation graph

Citing works published 2021 to 2026:

| | Relations |
|---|---:|
| Reported by OpenAlex | 1,130,948,920 |
| Reported by OpenCitations, both ends found | 929,067,416 |
| **United, each pair once** | **1,302,035,602** |
| in both sources | 752,228,112 |
| only in OpenAlex | 378,228,627 |
| only in OpenCitations | 171,578,863 |
| starting from a record, not scholarship | 237,913,593 |

Adding the two sources would give 2,060,016,336, 58% too many.

91% of what only OpenCitations has (156,805,402) starts from a record. In a
sample of 4,000, nine in ten were dataset records. Counting them as citations
would have been wrong, so they are kept apart.

Journal works receive 926,757,597 citations from scholarship: 702,336,956 in
both sources, 211,595,022 (22.8%) only in OpenAlex, 12,825,619 (1.4%) only in
OpenCitations. 785,992,515 come from articles and reviews in journals, and
36,535,981 of those (4.6%) from the same journal.

Of the 1,166,806,672 OpenCitations relations read, 191,935,763 are from citing
works outside the years, 40,511,090 have a citing and 5,168,551 a cited record
that finds no work in OpenAlex, and 123,852 are loops. The files hold
2,556,381,540 relations; the dump's page states 2,559,460,009. One file,
counted line by line, agrees with this count.

## Data quality

For the 192,330 journals of the corpus, works published 2021 to 2025 and
citations up to 2025:

| State | Journals |
|---|---:|
| Citations observed | 104,111 |
| Observed zero | 15,781 |
| Citations could not be observed for any work | 7,758 |
| No eligible work in these years | 2,918 |
| No work in these years | 35,758 |
| In no source | 26,004 |

The share of works that is ever cited depends on the identifier: 53% with a
Crossref DOI, 8% with another DOI, 3% without one. Some of this is real, but much
is what the sources can see. Shares of eligible works by language:

| Language | Works | Without DOI | Citations observable |
|---|---:|---:|---:|
| English | 23,478,884 | 4.3% | 95.3% |
| Spanish | 806,259 | 23.5% | 76.3% |
| Portuguese | 783,855 | 19.7% | 80.0% |
| Russian | 381,817 | 14.9% | 84.9% |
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

These lookups were made on the first build. After the corrections below, the 120
works of the first check have the same counts.

## Corrections before publication

An automated review of the code found four faults, all corrected and the graph
rebuilt on the same day:

- 241 journals of the corpus, whose source OpenAlex types as proceedings, book
  series or repository, had no works. 1,871,390 works were added, most of them
  SSRN preprints, which are not eligible.
- A citation took the year of a duplicate record in some cases. The kept record
  now decides, and 56,614 relations whose kept record lies outside 2021 to 2026
  are gone.
- `distribution` did not tell a measured zero from one that cannot be seen: of
  15,217,780 works at zero, 1,868,627.
- Results could be reused for other years. They no longer can.

The works of the 241 sources were read in a second pass over the snapshot and
added to the first extract, not extracted again.

## Limits

- No check covers citations to works without a DOI.
- Journals without an ISSN in OpenAlex are outside the corpus.
- 240,953 OpenCitations records name more than one OpenAlex work.
- `citation-graph.yml` in posi-engine has not run on GitHub yet. The same
  scripts ran here, on four processors and 16 GB of memory, in about 90 minutes
  without the downloads of OpenCitations.
