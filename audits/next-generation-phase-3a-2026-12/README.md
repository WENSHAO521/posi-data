# PQF 2.0 beside PQF 1.0 (shadow run, 2026-12-31)

No published score, status or certification was changed. Method:
[PQF-2.0-SPEC.md](../../PQF-2.0-SPEC.md). Not yet independently reviewed.

## Sample

`sample.csv`: 282 indexed journals, seed 2. 14 per language where the language
has that many, 42 English, 28 not listed in DOAJ, at most two per host. Two
earlier samples (272 journals) were used to write the wording and are excluded.
Groups are equal in size, so the totals do not estimate the whole index.

PQF 1.0 here is the automated pre-screen on the journal pages (`PQF v1.0-auto`,
scored between June and December 2026), not a certification score.

## Results (`sample-summary.json`)

89 of 282 sites could not be read: 43 unreachable, 26 refused, 13 closed to
robots, 4 with a dead address, 3 that need a browser.

The 193 that could be read:

| PQF 1.0 pre-screen | Eligible in 2.0 | Insufficient evidence | Review required |
|---|---|---|---|
| Eligible (70 or more) | 20 | 5 | 3 |
| Review required (50 to 69.99) | 29 | 5 | 12 |
| Insufficient evidence (40 to 49.99) | 27 | 7 | 8 |
| Not eligible (below 40) | 38 | 12 | 27 |
| **All** | **114** | **29** | **50** |

- **The pre-screen score says nothing about what these journals publish.** Its
  rank correlation with the number of verified criteria is 0.035.
- 38 of the 77 journals the pre-screen puts below 40 state all eight mandatory
  items on their websites.
- Not listed in DOAJ: 12 of 18 read are eligible. Listed: 102 of 175.
- Low results by language need care: French 2 of 13 eligible, Chinese 0 of 12
  (11 of them open, not absent). Groups are small.

## Core Collection (`core-totals.json`)

32 journals, 28 read: 15 eligible, 8 insufficient evidence, 5 to review. In all
8 the ethics policy was not found. One site has a page titled "publication
ethics" with no text under the title.

Here the PQF 1.0 score and the number of verified criteria agree (rank
correlation 0.83, 28 journals).

**Conflict of interest.** 14 of the 32 journals are published by Panorama
Scholarly Group, which operates POSI, and 3 by Asia Technology Research
Institute, a publishing partner.

| Publisher | Journals | Eligible | Insufficient evidence | Review required |
|---|---|---|---|---|
| Operator | 14 | 13 | 0 | 1 (site refused) |
| Partner | 3 | 0 | 0 | 3 (site down) |
| Others | 15 | 2 | 8 | 5 |

The rules are the same for all, and the mandatory set comes from the
international Principles. Even so the operator's journals do much better, and
no person outside the operator has reviewed why.

## Accuracy

The AI system that wrote the method read a random 160 findings and all
"nothing found" records of mandatory criteria. This is not an independent check.

| Records | Right |
|---|---|
| Finding, mandatory criterion | 71 of 80 |
| Finding, recommended criterion | 69 of 80 |
| Nothing found, mandatory, first pass | 41 of 52 |
| Nothing found, mandatory, after corrections | 34 of 39 |

The patterns behind the errors, and seven faults found in code review, were
corrected and the sample run again; the results above are from that last run.
Between the last two runs 3 of 282 outcomes changed. Accuracy after the last corrections has
not been measured on new journals.

## Choice of the mandatory set

| Set | Eligible | Insufficient evidence | Review required |
|---|---|---|---|
| Eight criteria (chosen) | 114 | 29 | 50 |
| Every unconditional "must" of the Principles (13) | 45 | 90 | 58 |

The outcome depends strongly on this choice, so it needs a person's decision.

## Not published here

Results by journal name. They come from an experimental method with known
errors and no journal has had a chance to answer.

## Not done

- No independent or second reviewer, so no inter-rater agreement.
- Persian sites (0 of 14 read) and sites that need a browser.
- A run over the whole index (about 26,000 journals).
