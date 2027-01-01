# CITATION-INDICATORS-2.0: PCI, PCS and PNCI from citation relations

**Status: experimental (shadow).** PCI-1.0, PCS-1.0 and PNCI-1.0 stay in force
and no published value reads this method. Not yet independently reviewed. The
target is the edition of December 2027.

Versions: `PCI-2.0-shadow.3`, `PCS-2.0-shadow.3`, `PNCI-2.0-shadow.3`.
Implementation: posi-engine `src/indicators/`, `scripts/indicators/`. First run
and checks: [audits/next-generation-phase-3c-2026-12](./audits/next-generation-phase-3c-2026-12/README.md).
What shadow.2 changes, with its evidence:
[audits/next-generation-doi-observability-2026-12](./audits/next-generation-doi-observability-2026-12/README.md);
what shadow.3 changes:
[audits/next-generation-retractions-2026-12](./audits/next-generation-retractions-2026-12/README.md).

## 1. Data

The publication inventory and citation graph of
[CITATION-GRAPH-0.1](./CITATION-GRAPH-0.1-SPEC.md), and the subjects of
publications of [PSC-CROSSWALK-1.0](./PSC-CROSSWALK.md) § 6. Retractions and
notices are read from the register of [WORK-UPDATES-1.0](./WORK-UPDATES-1.0-SPEC.md),
not from OpenAlex's flag. Every relation
counts once, however many sources report it. No citation total of a database is
used.

## 2. Definitions

*Y* is the metric year, the last year whose citing works are complete.

| Indicator | Items published | Cited in | Value |
|---|---|---|---|
| PCI(Y) | Y−2 to Y−1 | Y | citations / items |
| PCI-5(Y) | Y−5 to Y−1 | Y | citations / items |
| PCS(Y) | Y−3 to Y | Y−3 to Y | citations / items |
| PNCI(Y) | Y−4 to Y−1 | Y−4 to Y | mean over items of citations / expected citations |

PCI keeps the formula of PCI-1.0. PCS has another window than PCS-1.0 (items of
Y−4 to Y−1, cited until the day of the harvest), so the two are different
indicators and their values are not to be compared. PNCI keeps the four complete
years of PNCI-1.0 but ends the citations on a fixed date.

**Eligible items.** Articles, reviews, data papers and software papers, with or
without a DOI. Data papers are in the citable table of PJR-SPEC.md § 5; data and
software papers were typed as articles when that table was written. Conference
papers, preprints and book chapters are not counted (§ 7). Suspected duplicates
are not items.

**Notices are not items.** A retraction, correction or expression of concern is about
an article and is none, though OpenAlex types many as articles. A publication is left
out, as an item and as a citing work, when the register names it as a notice *and* its
registered title says so or repeats the title of the work it is about. It stays if it
has ten references or more, came out before the work it is about, or was itself taken
back: some sources register a pair the wrong way round. In doubt it stays, as about 6%
of those named do. A new version that replaces an earlier one is an item.

**Citations counted.** From articles and reviews in journals. Self-citations of the
journal are included; PCI and PCS are also given without them.

**Retraction.** The rule of WORK-UPDATES-1.0 § 6, for works retracted, withdrawn or
removed. The item stays in the denominator. Citations from it do not count. Citations
to it count when the citing work came out before the day it was taken back; if either
date is unknown they do not. The register is matched by DOI, so a retracted work
without a DOI is not seen.

**Denominator.** All eligible items, those whose citations cannot be observed
too. The value is therefore a floor: citations that were found, per item. Dividing
by the observable items only would be wrong, because an item that sources seldom
find becomes observable by being cited. Coverage is given beside the value and never multiplied
into it or used to scale it up.

## 3. Expected citations (PNCI)

- Comparison group: items of the same subject category (PSC level 2), year and
  type. Under 50 items or without any citation, the group of all types of that
  category and year; if that cannot be used either, the item is left out. Nothing
  is divided by zero and no constant is added.
- Population: corpus journals with at least 90% of items observable. Admission to
  the Core Collection plays no part.
- An item in several categories has weights that add up to 1. They count towards
  the groups and in the item's value: the weighted sum of citations / expected
  citations. Each item counts once, and the mean over the comparison population
  is exactly 1.
- An item without a subject is left out and lowers the reliability.

## 4. Reliability

It describes the data, not the journal. Nothing is ever `Verified` automatically.

| Status | When | Value |
|---|---|---|
| `STANDARD` | none of the below | yes |
| `PROVISIONAL` | 10 to 19 items; coverage 75% to under 90%; inventory check 50% to under 90%; over 10% of items unidentified; over 10% without a subject (PNCI); 80% or more of at least 20 citations to items with a DOI known from OpenAlex alone | yes |
| `INSUFFICIENT_DATA` | under 10 items; coverage under 75%; inventory check under 50%; no usable comparison group | no |
| `NOT_APPLICABLE` | no eligible item, or more conference papers, preprints and book chapters than eligible items | no |

Coverage is observable items over eligible items (§ 5). The inventory check compares
with Crossref's DOI counts and is skipped, not failed, for a journal that is not
at Crossref. The limits are candidates; the audit gives the evidence for each.

## 5. Observable items

A citation count of zero is a statement: nobody cited this. It may only be made of
an item that the sources would have found cited. An item is observable when

1. at least one relation cites it, or
2. works with its kind of identifier are found cited nearly as reliably as those
   with a DOI at Crossref.

The kinds are: DOI at Crossref, at DataCite, or at another agency (together, as
each is small); a printed DOI that doi.org does not know (**unregistered**); one that
could not be looked up; no DOI. Whether a DOI exists is asked at doi.org for every
item that OpenAlex finds in neither Crossref nor DataCite.

**How it is measured.** Items of each kind are drawn at random, those at Crossref in
the same languages and fields as the others. Semantic Scholar, which also reads full
texts, names the works that cite them. Recall is the share of these relations that
the citation graph has, given that the citing article is in the inventory. It is
taken over all citing articles, and over those whose reference list is known; the
lower counts, as a share of the recall at Crossref.

**The limit** is 75%, the lowest coverage at which a value is given (§ 4), and it is
the same for every kind. A kind with under 300 citations or 30 journals measured is
not observable. Recall is measured again with every new graph, so a kind can pass or
fail as sources improve.

**No bonus, no penalty.** The agency enters no formula. No value is raised for missing
citations or lowered for a kind of DOI. An uncited item of a kind that fails lowers the
coverage, as one without a DOI does, and if there are too many of them the journal gets
no value instead of a low one.

## 6. Fields given with each value

| Field of the brief | Here |
|---|---|
| PCS-N, PCS-C | `items`, `citations` |
| PCS-R | `status`, `reasons` |
| PCS-DC | `coverage` |
| PCS-CRC, PCS-NDC | `crossref_doi`, `non_doi`: share of items with a Crossref DOI, without any DOI; `zero_observable`: share whose kind of identifier passes § 5 |
| PCS-SCR, PCS-NS | `self_rate`, `without_self` |
| PCS-MV, PCS-DV | methodology version, and the graph and snapshot versions of the run |

The brief does not spell out these short names; this is how they are read. The
same fields are given for PCI. PNCI adds the median item, the share of the most
cited item, the share that comes from the journal's own citations, and the number
of normalized items.

`interval` says how much the mean depends on which items are in the window. It is
nominally 95% but holds the true mean less often in small journals, so it must not
be called a 95% confidence interval.

## 7. To be decided before this comes into force

- Whether conference papers in journals count, on both sides.
- Whether citing works outside journals count.
- Whether PNCI excludes a journal's own citations, together with the integrity
  rules of the next phase.
- An interval that holds its stated share in small journals.
- How a journal can be shown its kind of DOI, so that it can register DOIs that do not
  exist.
- Missing reference lists. By kind of DOI, citations of journals with Crossref DOIs are
  found; by language and region not equally: 42% of the known ones for journals in
  Indonesian and 53% for English-language journals in South-East Asia, against 90% in
  Western Europe ([phase 7](audits/next-generation-phase-7-2027-01/README.md)). Proposed:
  get the lists, measure recall by language and region with every graph, and bring nothing
  into force while a group of 300 citations or more stays under the limit of § 5.
- Independent review.

## 8. Not covered

Quartiles, zones and any ranking by these values; author and publisher
self-citation; citation anomalies.

## 9. Changelog

- **shadow.3** (2026-12-31): the register of retractions replaces OpenAlex's flag, so
  that citations made before a retraction count, and notices are no longer items or
  citing works (§ 2). Windows, formulas, limits and § 5 are unchanged.
- **shadow.2** (2026-12-31): uncited items count as zeros only if their kind of
  identifier is measured to be found (§ 5). Before, any DOI was enough. The check for
  citations known from one source uses the same items. Windows, formulas and limits are
  unchanged.
- **shadow.1** (2026-12-31): initial version.
