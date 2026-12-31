# CITATION-GRAPH-0.1: publication inventory, citation graph and data quality

**Status: experimental.** No published POSI metric, rating or ranking reads
these data. Indicators computed from them (PCI, PCS and PNCI on citation
relations) need their own specification and version.

Implementation: posi-engine `src/graph/` and `scripts/graph/`. Versions:
`INVENTORY-0.1`, `GRAPH-0.1`, `QUALITY-0.1`.

## 1. Sources

| Source | Used for | Licence |
|---|---|---|
| OpenAlex snapshot (Parquet) | works, their journal, reference lists | CC0 |
| OpenCitations Index dump | citation relations | CC0 |
| OpenCitations Meta dump | which OpenCitations record is which work | CC0 |
| Crossref `/journals` | DOIs per journal and year, as a check on the inventory | facts |

OpenCitations is built largely from the reference lists that publishers deposit
with Crossref, which OpenAlex reads as well. A relation in both is evidence that
both processed it, not two independent observations.

## 2. Publication inventory

One row per work and journal: a work belongs to the journal of its primary
location in OpenAlex or, when that is not a journal, to the first journal among
its other locations (`held_elsewhere`). A source the POSI corpus lists as a
journal is one whatever type OpenAlex gives it (proceedings, book series, a
preprint server with an ISSN); it holds the works whose primary location it is
and that no other journal holds. Two records with one DOI are one work.
Counts by journal and year:

| Field | Meaning |
|---|---|
| `total` | every work of any type |
| `eligible` | article or review, not paratext: the rule the published metrics use |
| `verified` | eligible and listed by Crossref, DataCite, PubMed, DOAJ or arXiv |
| `doi`, `crossref_doi`, `other_doi`, `no_doi` | eligible works by identifier |
| `unresolved` | eligible, no DOI, in no registry, and without all of title, author, year and first page |
| `suspected_duplicates` | same journal, year and title as another record, and the same first page or first author |
| `retracted` | eligible works marked retracted; they stay in `eligible` |

Missing a DOI removes nothing. Types that are not counted are listed by name in
`types`.

## 3. Citation graph

- One relation per pair (citing work, cited work), however many sources report
  it. Totals of different sources are never added.
- Relations of citing works published in the years of the edition, whatever the
  age of the cited work. The citing year is OpenAlex's, taken from the record that
  is kept when two share a DOI.
- `src` holds the sources as bits: 1 OpenAlex, 2 OpenCitations, 3 both.
- A repeated reference counts once. A work citing itself is dropped.
- An OpenCitations record is joined to a work by DOI, then by OpenAlex number. A
  relation with an end that finds no work is counted as unresolved, not guessed.
- An edition is immutable. When a relation was first observed is the date of the
  earliest edition that holds it.

- `rec` marks a relation that starts from a record rather than scholarship:
  OpenAlex types dataset, software, supplementary-materials, paratext,
  peer-review, erratum, retraction, libguides and other. It stays in the graph
  and is not counted as a citation.

`work-citations` gives, for each journal work and citing year:

| Field | Citing works counted |
|---|---|
| `n` | every scholarly type, in a journal or not |
| `nj` | eligible works in journals, not retracted |
| `nj_self` | those of `nj` from the same journal |
| `n_openalex_only`, `n_opencitations_only` | those of `n` with one source |
| `n_from_retracted` | those of `n` that are retracted |
| `n_records` | records, not part of `n` |

Which of them an indicator uses is for that indicator's specification.

## 4. Data quality

Quality describes how much of a journal can be seen. It is not a judgement of
the journal and enters no score.

State of the citation count of a work:

| State | When |
|---|---|
| `OBSERVED_POSITIVE` | at least one relation |
| `OBSERVED_ZERO` | none, and the work has a DOI, so both sources could name it. **Too wide:** many such DOIs are not registered or seldom matched; indicators use [CITATION-INDICATORS-2.0](./CITATION-INDICATORS-2.0-SPEC.md) § 5 |
| `NOT_OBSERVABLE` | none, and the work has no DOI |
| `UNRESOLVED_IDENTITY` | none, and the work cannot be identified (section 2) |
| `PENDING_VERIFICATION` | suspected duplicate |
| `INSUFFICIENT_DATA` | no publication year |
| `NOT_APPLICABLE` | not an eligible type |

For a journal, `NOT_INDEXED` means that no source places a work in it,
`NOT_APPLICABLE` that it has works but none in the years looked at,
`INSUFFICIENT_DATA` that none of those is eligible, and `SOURCE_UNAVAILABLE` that
a source did not answer. None of them is a zero.

`distribution` gives how many works of a journal share each count, by year, type,
subfield and state. A count of 0 is a measured zero only in `OBSERVED_ZERO`.

Every coverage ratio is stored with its numerator and denominator. **Citation
observability** is works in `OBSERVED_POSITIVE` or `OBSERVED_ZERO` over eligible
works. It is not the share of the world's citations that is known. The labels
high (90% and above), standard (75%), limited (50%) and insufficient are
candidates and decide nothing. No missing citation is estimated.

**Inventory check**: works OpenAlex lists as Crossref records over the DOIs
Crossref counts for the same journal and years. Crossref also counts issue and
cover records, so a low ratio asks for a look and does not count missing works.

## 5. Not covered

- Author self-citation, publisher self-citation and citation anomalies.
- Citing works published before the first year of the edition.
- J-STAGE, KCI and KISTI, whose terms do not allow this use at present.
- Works that neither OpenAlex nor its sources list.
- Merging the works that one OpenCitations record names together. The relation
  goes to one of them, so the same citation can appear twice in rare cases.
