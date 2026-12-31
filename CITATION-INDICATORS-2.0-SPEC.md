# CITATION-INDICATORS-2.0: PCI, PCS and PNCI from citation relations

**Status: experimental (shadow).** PCI-1.0, PCS-1.0 and PNCI-1.0 stay in force
and no published value reads this method. Not yet independently reviewed. The
target is the edition of December 2027.

Versions: `PCI-2.0-shadow.1`, `PCS-2.0-shadow.1`, `PNCI-2.0-shadow.1`.
Implementation: posi-engine `src/indicators/`, `scripts/indicators/`. First run
and checks: [audits/next-generation-phase-3c-2026-12](./audits/next-generation-phase-3c-2026-12/README.md).

## 1. Data

The publication inventory and citation graph of
[CITATION-GRAPH-0.1](./CITATION-GRAPH-0.1-SPEC.md), and the subjects of
publications of [PSC-CROSSWALK-1.0](./PSC-CROSSWALK.md) § 6. Every relation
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
papers, preprints and book chapters are not counted (§ 6). Suspected duplicates
are left out on both sides.

**Citations counted.** From articles and reviews in journals that are not
retracted. Self-citations of the journal are included; PCI and PCS are also given
without them.

**Retraction.** A retracted item stays in the denominator. Citations to and from
retracted works do not count. The retraction date is not in the data, so all
citations to a retracted item are left out, also earlier ones; PJR-SPEC.md § 7
leaves out only later ones.

**Denominator.** All eligible items, those whose citations cannot be observed
too. The value is therefore a floor: citations that were found, per item. Dividing
by the observable items only would be wrong, because an item without a DOI becomes
observable by being cited. Coverage is given beside the value and never multiplied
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

Coverage is observable items over eligible items. The inventory check compares
with Crossref's DOI counts and is skipped, not failed, for a journal that is not
at Crossref. The limits are candidates; the audit gives the evidence for each.

## 5. Fields given with each value

| Field of the brief | Here |
|---|---|
| PCS-N, PCS-C | `items`, `citations` |
| PCS-R | `status`, `reasons` |
| PCS-DC | `coverage` |
| PCS-CRC, PCS-NDC | `crossref_doi`, `non_doi`: share of items with a Crossref DOI, without any DOI |
| PCS-SCR, PCS-NS | `self_rate`, `without_self` |
| PCS-MV, PCS-DV | methodology version, and the graph and snapshot versions of the run |

The brief does not spell out these short names; this is how they are read. The
same fields are given for PCI. PNCI adds the median item, the share of the most
cited item, the share that comes from the journal's own citations, and the number
of normalized items.

`interval` says how much the mean depends on which items are in the window. It is
nominally 95% but holds the true mean less often in small journals, so it must not
be called a 95% confidence interval.

## 6. To be decided before this comes into force

- Whether conference papers in journals count, on both sides.
- Whether citing works outside journals count.
- Whether PNCI excludes a journal's own citations, together with the integrity
  rules of the next phase.
- An interval that holds its stated share in small journals.
- Independent review.

## 7. Not covered

Quartiles, zones and any ranking by these values; author and publisher
self-citation; citation anomalies.
