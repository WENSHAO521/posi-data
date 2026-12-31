# WORK-UPDATES-1.0: retractions, corrections and expressions of concern

**Status: experimental.** No published POSI metric, rating or ranking reads
this register; the shadow indicators do. It supplies what [PJR-SPEC.md](./PJR-SPEC.md) § 7 needs and had
not: which works were taken back, and when. Not yet independently reviewed.

Implementation: posi-engine `src/updates/` and `scripts/updates/`. Schema:
`schema/work-update.schema.json`.

## 1. What it records

One record per work that a source says was updated after publication, with every
piece of evidence. The work is never removed, and nothing is said about who was
at fault: reasons, authors and institutions are not kept.

| Kind | Meaning | Status it gives |
|---|---|---|
| `retraction` | the work is retracted | `retracted` |
| `withdrawal`, `removal` | the publisher withdrew or removed it | `withdrawn` |
| `superseded` | withdrawn because it is out of date or a later version replaced it | `superseded` |
| `expression_of_concern` | readers are warned; no decision yet | `expression_of_concern` |
| `correction` | correction, erratum, corrigendum, addendum, clarification | `corrected` |
| `partial_retraction` | part of the work is retracted | `corrected` |
| `reinstatement` | a retraction was undone | ends the retraction before it |

A work has one status, the first that applies in this order: taken back
(`retracted`, `withdrawn`), `expression_of_concern`, `superseded`, `corrected`,
`published`. A retraction after a reinstatement stands again. New versions and
editions are relations between versions and are not in this register.

## 2. Sources

| Source | What is read | Terms |
|---|---|---|
| Crossref REST API | updates that publishers registered; titles marked "RETRACTED:" and the like | facts, free to reuse |
| Retraction Watch data (Crossref) | the whole file, updated every working day | free to reuse; a citation is requested |
| PubMed E-utilities | notices linked to the work they retract, question or correct | free; credit NLM, say when data are not current |

Works without a DOI are included when a source gives a PMID. The DOI agency plays
no part. OpenAlex's `is_retracted` is **not evidence**: it has no date or source
and is also set on the notices. It only shows where to look (§ 5).

The three sources are not independent. Retraction Watch reads PubMed and
publishers' sites, and PubMed takes data from publishers. `certainty` therefore
says `several_sources` or `one_source` and not "verified".

## 3. From evidence to one record

- Works are joined by DOI and PMID with the identity rules of posi-engine
  `src/identity/`. Sources that pair one PMID with different DOIs are in
  conflict: the DOI decides, and the pair is listed.
- A work is taken back once, however many notices say so. Other updates are the
  same when their notices share an identifier.
- Retraction Watch entries without a DOI or a PMID cannot be tied to a work. They
  are counted and left out, not matched by title.
- **Marks on the wrong record.** Some publishers register a notice as an update of
  itself. It is left out when its title is that of a notice ("Retraction Note:")
  or another source shows which work that notice is about. So is an update
  registered the wrong way round, when another source has the same pair right.
- A withdrawal registered as the next version of the same review (Cochrane's
  `.pub2`) and one that Retraction Watch explains as "Withdrawn as Out of Date"
  are `superseded`.
- Nothing disappears between editions. Evidence keeps the day it was first and
  last seen; an update no source gives any more stays, with
  `still_reported: false`, and no longer decides the status. Date and certainty
  come from the evidence that sources still give.

## 4. Dates

The date is that of the notice, never of the work. The most exact date is used
and, when equally exact, the one of Retraction Watch, then PubMed, then Crossref.
A date known to the month or year starts with its first day.

A mark on the work's own Crossref record carries as a rule the day the work came
out. That date is not used: such a work is taken back, date unknown, unless
another source has the date. Where Retraction Watch says that a date is unknown,
only the year is kept.

## 5. Checks against OpenAlex

Works that only OpenAlex marks as retracted are looked up at Crossref. If the
registered title carries the publisher's mark, that is evidence without a date;
otherwise the work is listed as unconfirmed and stays out of the register.

## 6. Effect on citation counts (PJR-SPEC.md § 7)

For works that are `retracted` or `withdrawn`:

1. The work stays in every denominator it was in.
2. Citations **from** it do not count.
3. Citations **to** it do not count when the citing work was published on or after
   the day it was taken back. Earlier ones count.
4. When either date is unknown, nothing shows that the citation came first, and it
   does not count.

Corrections, partial retractions, expressions of concern and superseded works
change no count.

§ 7 says "from the retraction date forward" for both directions. A retracted work
has only one publication date, before its retraction, so rule 2 reads it as: once
the work is taken back, its reference list counts for nothing.

The rule is code (`src/updates/policy.mjs`) and is tested. PCI-1.0, PCS-1.0 and
PNCI-1.0 cannot apply it, since they use totals that cannot be split by citing
work. The shadow indicators of
[CITATION-INDICATORS-2.0](./CITATION-INDICATORS-2.0-SPEC.md) apply it from shadow.3
on, and with them AJR-2.0 and CITATION-INTEGRITY-1.0. They also leave out the notices
themselves (`src/updates/notices.mjs`).

## 7. Limits

- Corrections are far less complete than retractions: they are seen when the
  publisher registers them or PubMed lists them.
- A journal with many entries may only be one that corrects its record openly.
  Counts by journal are no measure of its integrity.
- The end of an expression of concern is hardly ever registered, so the status can
  outlive the concern.
- Publishers that register nothing and are not read by the other two sources are
  missing. This is likelier for small journals and languages other than English.
- A wrong entry in a source becomes a wrong entry here. Each record names its
  sources, so it can be checked and corrected there.
