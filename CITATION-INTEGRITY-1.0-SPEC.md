# CITATION-INTEGRITY-1.0: signals of unusual citation

**Status: experimental (shadow).** No metric, rating, ranking or page reads
these signals, and results by journal are not published. Not yet independently
reviewed.

Version: `CITATION-INTEGRITY-1.0-shadow.2`. Implementation: posi-engine
`src/integrity/`, `scripts/integrity/`. First run and checks:
[audits/next-generation-phase-5b-2026-12](./audits/next-generation-phase-5b-2026-12/README.md).
Run again with the register of retractions, limits unchanged:
[audits/next-generation-retractions-2026-12](./audits/next-generation-retractions-2026-12/README.md).

## 1. What a signal is

A reason for a person to look, not a finding of misconduct
([GOVERNANCE-1.0](./GOVERNANCE-1.0.md) § 7). It never lowers a value, removes a
citation or withholds a metric. The rules do not read who publishes a journal.

| State | Given by |
|---|---|
| `NOT_ASSESSED`, `NO_SIGNAL`, `RISK_FLAG` | the program |
| Under review, confirmed invalid, resolved | a person only, with evidence and a decision on record |

`NO_SIGNAL` is not a certificate. When the reference lists of the journal's own
articles are missing, the result says `self_citation_not_observable`.

## 2. Data

The citations that PCI-2.0 counts for the metric year *Y*
([CITATION-INDICATORS-2.0](./CITATION-INDICATORS-2.0-SPEC.md)): given in Y by
articles and reviews in journals to items of Y−2 and Y−1. Retracted works, notices and
suspected duplicates are treated as there. A journal is assessed from 20 such citations and 10
items.

## 3. Signals

| Signal | When |
|---|---|
| `self_citation` | The journal's share of its own citations is over 30% and over the 95th percentile of its category. Over one half is always enough. |
| `concentrated_source` | One other journal gives over 15% of the citations, at least 15, and at least five times the share it gives to the rest of the category. |
| `reciprocal_citation` | Two journals each give the other over 15%, at least 15 citations each way (PJR-SPEC.md § 9), with the same fivefold condition. |
| `sudden_rise` | PCI more than doubles beyond the change of its category and beyond chance, and at least half of the rise comes from the journal itself, from one other journal, or from works that cite it ten times or more. |

- **Small numbers.** For `self_citation` and `concentrated_source` the lower end of
  the 95% Wilson interval must pass the limit, not the share itself.
- **Category.** The 95th percentile needs 50 journals of the category; otherwise
  that of all journals is used.
- **Rises that are not signals** are described only: a broad one, one carried by
  a single article, and one that follows reference lists becoming visible in the
  data. A rise is looked for when the year before had 10 citations and a PCI of 0.1.
- **One direction is enough.** A journal can be lifted by another that receives
  nothing in return, so reciprocity is not required for `concentrated_source`.

## 4. What to read first

`high` priority: signals of two kinds (itself, another journal, a rise), or citations aimed at the two counted
years. The latter means that, of the citations to items of the last four years,
those to the last two make up a share at least 10 points higher than among
everyone else's, and beyond chance. Priority orders the reading. It does not
say how grave a case is.

`citations_from_one_database`: 80% or more of the citations are known from
OpenAlex alone. The reviewer checks the data first, because some references are
matched by title and land on the wrong work.

## 5. Ordinary reasons a reviewer should rule out

- Another edition or language of the same journal, or one journal under two
  records.
- A former title, a split, a supplement or a sister journal.
- The main journal of a small field, or a field with few journals.
- A journal that publishes the society's guidelines or yearly reports.
- A serial that lists the literature, such as case-report digests.

## 6. Limits of the method

- Donors whose reference lists are missing cannot be seen.
- Large journals hide: a set of citations that would matter in a small journal is
  a small share in a large one.
- Works of ten or more references to one journal are counted for a rise only.
- All limits are candidates.

## 7. To be decided before this comes into force

- Who reviews, how a journal is heard, and the kind of decision record.
- PJR-SPEC.md § 9 withholds the metric of a journal *under review*;
  GOVERNANCE-1.0 § 7 asks for a decision with evidence. The two need one wording.
- Whether anything about a flag is ever published before a decision.
- Independent review.

## 8. Not covered

Self-citation of authors and publishers, groups of three or more journals,
concentration on single articles, retractions, duplicate publication and
fabricated references.
