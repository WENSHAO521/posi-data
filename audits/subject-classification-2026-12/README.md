# Subject classification: PSC-CROSSWALK-1.0 as shadow (2026-12-31)

Run on the December 2026 corpus (192,330 journals) with OpenAlex source
records of the snapshot of 2026-10-14. No published category, ranking or
journal record was changed. Method: [PSC-CROSSWALK.md](../../PSC-CROSSWALK.md)
§ 6. Tools: posi-engine `scripts/subjects/`.

## Why categories moved and some stayed empty

- **Names.** The published crosswalk (0.3) matches OpenAlex field names. It
  lists "Veterinary Science"; OpenAlex's field is called "Veterinary", so all
  veterinary topics were dropped and the journals fell into their next field.
- **Level.** It maps at field or subfield, where ten more categories have no
  row that leads to them.
- **OpenAlex replaced its topic classifier in October 2026.** Between
  POSI's September and December data the leading topic changed for about 70%
  of journals; from 22 October to December for 10%. No crosswalk can undo that
  break.
- **Topics change subfield.** OpenAlex's live API and its October snapshot
  list the same 4,516 topics, but place 1,004 of them in different subfields
  and name 118 differently.

## Agreement with DOAJ's editors (`doaj-agreement.json`)

DOAJ's editors assign Library of Congress classes to each journal. The
classifier never sees them. Even OpenAlex ids were used to choose thresholds
and correct the crosswalk; the figures below are from the odd half.

| Journals | Number | Published category agrees | Shadow category agrees |
|---|---|---|---|
| High confidence as published | 7,610 | 78.6% | 82.2% |
| High confidence in the shadow run | 6,679 | 80.5% | 90.9% |
| High in both, different category | 877 | 27.5% | 79.4% |
| Medium in the shadow run | 1,505 | 59.1% | 72.8% |
| Low in the shadow run | 853 | 57.0% | 62.3% |

A journal agrees when its category is one that the Library of Congress class
covers. Some classes cover several categories, so these are generous for both
methods.

## Stability

Share of high-confidence journals whose category changed, both methods run on
the six leading topics that POSI kept for each journal (journals with 50
publications or more):

| Between | Published method | Shadow | Shadow with the hold rule |
|---|---|---|---|
| 22 October and December | 16.1% | 0.4% | 0.3% |
| September and December (classifier replaced) | 21.0% | 10.3% | 7.4% |

The published method's 16.1% comes mostly from the subfield and name
differences above, not from what the journals published.

## What would change (`summary.json`)

- 39 of the 42 level 2 categories can be reached. The other three, P1.07,
  P4.05 and P5.09, are the "other" categories; no topic is assigned to them.
  36 have at least one high-confidence journal; three small ones have none.
- Veterinary Science (P4.03) has 158 high-confidence journals, none before.
- 89,841 journals are high confidence, against 99,831 as published: the
  threshold is stricter, and 16,744 journals have an OpenAlex source that is
  not in the October snapshot and are left unclassified here.
- 10,123 journals are high in both but in another category
  (`review-queue.csv.gz`, largest first). Most frequent: Clinical Medicine to
  Health Sciences, 2,597.
- Of the 47,847 journals with an official rank in the 2026 citation ranking,
  26,374 keep their category at high confidence, 7,496 have another at high
  confidence, and 13,977 are not high confidence, have no single category or
  are missing from this run. **The 2026 ranking keeps the categories it was
  published with.**

## Publications (`work-summary.json`)

All publications of the same snapshot with a topic were classified:
168,574,436 of 168,595,725 have a category. Among the 159,134,951 eligible
publications in journals (articles and reviews), 155,036,458 (97.4%) have
one, and 20,803,317 of these (13.4%) are in two or three categories, with
weights that add up to 1. The SQL that does this gave the same category and
discipline as the reference code for all of 100,000 publications drawn at
random.

Classifying journals from their own publications, instead of OpenAlex's 25
topics, gives the same category for 71,932 of the 71,946 journals that are
high confidence in both. It does not agree better with DOAJ's editors (held-out
half):

| Journals classified from | All journals | High confidence |
|---|---|---|
| OpenAlex's 25 topics, all years | 82.2% of 9,722 | 90.9% of 6,674 |
| Publications, all years | 81.8% of 9,722 | 90.9% of 5,869 |
| Publications since 2021 | 78.9% of 9,722 | 90.6% of 5,505 |

A journal without data counts as not agreeing. The method therefore keeps the
25 topics. Publications since 2021 are used to find journals whose subject has
moved: `subject-drift.csv` lists 77 that are high confidence both ways with
different categories, out of 53,083. None was changed.

## Correction to the first run

The first files here let the order in which shares were added decide journals
that sit exactly on a threshold. That is fixed; 1,712 of 192,330 journals
changed in confidence, status or listed categories, and the counts by a few.

## Limits

- DOAJ lists open access journals only. Agreement for subscription journals
  is not measured.
- Nobody has reviewed the 4,516 topic decisions or the queue; they were made
  by Claude (AI) and checked against the DOAJ labels. There is no inter-rater
  figure. The level 3 names are POSI's draft.
- OpenAlex gives a source's 25 largest topics over all years, up to three per
  publication. The run on publications below shows that this rarely changes a
  high-confidence category.
- Of 158 officially ranked journals with "veterin" in the title, 76 come out
  as Veterinary Science, 27 as Animal and Dairy Science and 23 with no single
  category. The rest went to other categories or could not be classified.
- There is no independent subject label for single publications here, so the
  publication results are not checked for accuracy, only against the journals'
  labels.

DOAJ's journal list was taken from <https://doaj.org/csv> (metadata under
CC0). Its labels are used here for checking and are not stored.
