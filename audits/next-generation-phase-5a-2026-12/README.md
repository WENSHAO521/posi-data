# Next Generation, phase 5A: register of retractions, corrections and expressions of concern (2026-12-31)

First run of [WORK-UPDATES-1.0](../../WORK-UPDATES-1.0-SPEC.md). **No published
value was changed**, and no indicator reads the register. Not yet independently
reviewed. The register itself and values of single journals are not published.

Files: `summary.json` (the run), `validation.json` (checks), `measure.json` (effect
on the shadow indicators).

## Result

Read on 31 December 2026: every update record of the listed kinds at Crossref
(445,262 notices), the whole Retraction Watch file (75,108 rows) and every linked
notice in PubMed (256,888).

| Status | Works |
|---|---:|
| Retracted | 89,984 |
| Withdrawn or removed | 2,454 |
| Expression of concern | 5,971 |
| Superseded | 1,363 |
| Corrected | 416,318 |
| Published (reinstated) | 131 |
| **All works in the register** | **516,221** |

Of the 92,438 works taken back:

- 51,406 are named by several sources, 41,032 by one. No source is enough alone:
  22,493 are only at Crossref, 17,024 only in Retraction Watch, 1,515 only in PubMed.
- 73,503 have a date exact to the day, 6,970 to the month or year, 11,965 none.
- 729 have no DOI.

## What the sources get wrong

- **Dates at Crossref.** When a publisher marks the work's own record, the date is
  in 70% of cases more than a year earlier than Retraction Watch's: it is the day
  the work came out. Those dates are not used.
- **Notices marked as retracted.** 358 updates at Crossref were put on the notice
  instead of the work and are left out, besides those recognised by title.
- **OpenAlex's flag.** Of 78,344 articles, reviews and data or software papers
  flagged as retracted, 16,665 (21%) are the retraction *notices*. The shadow
  indicators count these as retracted items at present. The flag is otherwise
  good: of 3,180 works that only OpenAlex flags, 2,418 carry the publisher's mark
  in their title and were added. The other 762 are listed as unconfirmed. It misses
  4,870 items that are in the register.

## Checks

| Works taken back, by source | Works with a DOI | Found at Crossref | Title says so |
|---|---:|---:|---:|
| Several sources | 50,817 | 100 | 70 |
| Only Retraction Watch | 16,950 | 97 | 75 |
| Only PubMed | 1,449 | 93 | 26 |
| Only Crossref, separate notice | 10,528 | 100 | 95 |
| Only Crossref, the work's own record | 9,564 | 100 | 92 |

100 works were drawn from each row. A title without a mark does not contradict
the register: many publishers leave the title as it was, as the first row shows.
For the third row, PubMed itself lists 1,388 of the 1,389 works looked up there as "Retracted
Publication"; the last is a notice.

- **Dates.** Two sources that both give a day agree within 31 days for 93% to 96%
  of works, and on the same day for 86% to 90%.
- **Recount.** For the journal most changed in each of PCI, PCI-5 and PCS, plain
  code over the raw relations gave the same counts before and after.
- **Reruns.** The same input gives the same register, byte for byte, also when it
  starts from the edition before. All 516,221 records match the schema.

## Effect if the shadow indicators used it

Metric year 2025, corpus journals, compared with the OpenAlex flag they use now.
Two things change: citations made before a retraction count, as PJR-SPEC.md § 7
says, and notices are no longer taken for retracted works.

| | PCI-2.0 | PCI-5 | PCS-2.0 |
|---|---:|---:|---:|
| Citations counted now | 26,675,430 | 64,825,596 | 86,467,372 |
| Added | 20,576 | 36,107 | 102,687 |
| Removed | 5,331 | 10,789 | 18,885 |
| Journals with 20 items or more | 79,074 | 99,086 | 97,653 |
| of them changed by 1% or more | 211 | 219 | 357 |
| of them changed by 5% or more | 41 | 33 | 72 |

The total hardly moves (0.1%). A few journals with many retractions move a lot: the
largest rise in PCI is 0.86, the largest fall 0.35. PNCI was not measured.

## Limits and what is left

- 5,198 Retraction Watch rows have neither DOI nor PMID and are not in the register.
- 129 pairs of identifiers contradict each other and are listed for checking.
- About 30,000 correction notices, 17,000 retraction notices and 4,000 notices of
  concern are typed as articles by OpenAlex and stand in denominators. The register
  names them, so the next version of the indicators can leave them out.
- Adopting the register in PCI, PCS and PNCI needs a new shadow version (3C) and,
  before it is in force, an independent review.
- Updating on a schedule needs a decision on where the register is kept and whether
  it is published. A full run takes about an hour, nearly all of it waiting for
  Crossref's limit of one request a second.

Sources: Crossref; The Retraction Watch Database (Center for Scientific Integrity,
distributed by Crossref); PubMed, courtesy of the U.S. National Library of
Medicine, as of 31 December 2026 and not updated since.
