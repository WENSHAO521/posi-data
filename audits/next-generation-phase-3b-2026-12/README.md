# Next Generation, phase 3B: AJR-E, AJR-M and the step between them (2026-12-31)

First shadow run of [AJR-2.0](../../AJR-2.0-SPEC.md). Publications are counted to
30 September 2026; the websites were read on 31 December 2026.
**No published rating was changed**, and the monthly ratings go on with AJR-E-1.2,
AJR-M-1.2 and LIFECYCLE-1.1. Not yet independently reviewed. Results of single
journals are not published.

Files: `summary.json` (the run), `validation.json` (every comparison below).

## Result

1. **AJR-M 2.0 is usable for further testing.** It counts citation once instead of
   three times. Whether citation should keep 35 points is open.
2. **AJR-E 2.0 should not come into force as a score.** It hardly tells journals
   apart: 120 of 198 get an A+, 57 have exactly 100 points.
3. **Nine letters are finer than the data allow**, in both models.
4. **Age alone puts too many journals in the mature group:** 125,810 instead of 53,659.

## Stages

175,540 corpus journals are in the inventory.

| Stage | Journals |
|---|---:|
| Mature | 53,659 |
| Unobserved (nothing in the last 24 months in the index) | 51,511 |
| Early stage | 29,811 |
| Transition | 23,616 |
| Unknown (no dated eligible item) | 11,766 |
| Observation (under 12 months) | 5,177 |

Reasons for transition, more than one possible: citations not measured 15,060; a year
without items 11,067; too few items 8,518.

**Stability of the rule**, replayed for 2019 to 2025 with item counts only (past PNCI
do not exist):

| Rule | Mature in 2025 | Left | Changed and changed back within two years |
|---|---:|---:|---:|
| One limit, 20 items and 4 years | 68,221 | 19,114 | 2,593 |
| One limit, 30 items and 5 years | 60,277 | 17,743 | 2,576 |
| **30 and 5 to enter, 20 and 4 to stay** | 64,755 | 12,515 | **75** |

**Number of items.** PNCI computed from two random halves of a journal's items:
reliability 0.66 with 5 to 9 items, 0.79 with 10 to 19, 0.86 with 20 to 29, 0.91 with
30 to 49, 0.95 with 50 to 99, 0.99 with 200 or more. With 30 to 99 items it hardly
depends on age (0.90 to 0.94), so items matter more than years. The median PNCI does
rise with age, from 0.03 in the second year to 0.17 in the sixth, which is why the 60
months stay.

**Start dates.** Of 30 Core Collection journals 26 match the published first month and
the others differ by one to four months. Of 974 journals of the PQF comparison set, 834
are within 12 months of the recorded start.

## Ratings

711 journals have site records: the Core Collection, the comparison set of phase 3A and
400 journals drawn at random for this phase (200 early, 200 older; read 31 December
2026). A model applied to 639.

| | Standard | Provisional | Insufficient data |
|---|---:|---:|---:|
| AJR-E | 158 | 40 | 137 |
| AJR-M | 166 | 23 | 115 |

Of the 252 journals without a score, 207 have a website that could not be read.

| | Journals | Median | 10% below | 10% above | Usual range |
|---|---:|---:|---:|---:|---:|
| AJR-E | 198 | 93.3 | 64.4 | 100 | ± 10.3 |
| AJR-M | 189 | 78.3 | 58.0 | 91.9 | ± 8.3 |

**Letters.** The range stays within one letter for none of the AJR-E and 3 of the AJR-M
results. When the site check is simulated twice with its known error, the letter is the
same for 26% (AJR-E) and 38% (AJR-M); with three bands it would be 68% and 77%.

**One journal, two models.** 184 journals could be scored with both. Rank correlation
0.62; AJR-M is 11.3 points lower (median) and over 25 lower for one in ten. A journal
that becomes mature will usually lose points without having changed.

## Citation counted once

| 52,874 mature journals | PCI | PCI-5 | PNCI |
|---|---:|---:|---:|
| Rank correlation with PNCI | 0.93 | 0.95 | |
| Variance inflation | 9.5 | 15.3 | 11.4 |

Replacing the three by PNCI changes the 35 points by 1.0 (median), and by less than 4.8
for 95% of journals.

**The 35 points act like more.** Citation is the part in which journals differ most, so
it makes 65% of the differences in the total.

| Citation points | Share of the differences | Rank correlation with 35 points |
|---:|---:|---:|
| 0 | none | 0.67 |
| 10 | 19% | 0.86 |
| 20 | 37% | 0.96 |
| **35** | 65% | |
| 50 | 84% | 0.98 |

About 19 points would give citation 35% of the differences. This is a choice about what
AJR-M is for; no data can settle it. Shadow.1 keeps the 35 in force.

## Other weights

| | AJR-E | AJR-M |
|---|---:|---:|
| Leaving out any one part (not citation), rank correlation at least | 0.957 | 0.971 |
| All parts equal | 0.977 | 0.984 |
| All items equal | 0.991 | 0.981 |
| Letter changes with equal parts | 29% | 23% |
| One item in five missing at random, median change of score | 1.0 | 1.4 |

The order of journals depends little on the exact points, the letters more. The parts of
AJR-M overlap little (variance inflation at most 2.4). Governance and integrity are the
closest (0.70). Stability makes under a tenth of the differences in either model.

**Even output.** The formula in force lowered small and growing journals: 0.63 of 1 for
those under 10 items a year, 0.64 for growing ones. With chance and trend removed: 0.77
and 0.78.

## Who gets a rating

- **Language, stage.** Of journals of 60 months or more, 52% in English and 54% in
  Indonesian are mature. Unobserved: Japanese 99%, Chinese 96%, Persian and Korean 84%,
  English 28%. In Thai 94% are in transition, because works without a DOI are rarely
  seen as cited.
- **Language, score.** AJR-E median: English 95.6 (138 journals), Portuguese 81.8 (8),
  Spanish 79.7 (18). AJR-M: Spanish 81.9 (23), English 80.2 (108), Polish 70.2 (9),
  Portuguese 69.4 (20). Whether this is practice or the reading of the sites is not
  known; the groups are small.
- **Size and field.** AJR-M median 77.4 with 100 to 499 items and 80.1 with 500 or more;
  74.0 to 79.4 by domain.

**Conflict of interest.** 14 Core Collection journals are published by Panorama
Scholarly Group, which operates POSI, and 3 by Asia Technology Research Institute, a
publishing partner. The rules are the same for all and read no publisher.

| Publisher | Journals | Scored, in force | Mean | Scored, 2.0 | Mean |
|---|---:|---:|---:|---:|---:|
| Operator | 14 | 7 | 88.5 | 5 | 97.6 |
| Partner | 3 | 3 | 71.2 | 0 | |
| Others | 15 | 9 | 59.6 | 6 | 72.6 |

The operator's journals score higher in both versions. AJR-E mostly rewards statements
on a website, and the operator knows the criteria. An independent reviewer should look at
this first. The partner's website answered with an error on both days it was read. For the
10 journals scored in both versions the rank correlation is 0.85.

## Problems found

1. **An index that stops looks like a journal that stopped.** 40 sampled journals had no
   recent items; many still have a working website. They are called unobserved, and a gap
   counts only where the inventory is confirmed against Crossref.
2. **Volume, issue and page data show who has a DOI, not who keeps good records**
   (present for 94% of items of journals with DOIs, 19% without). Not scored.
3. **AJR-M-1.2 counts a missing citation indicator as zero**, against its own
   specification. No journal has been rated with AJR-M, so no published value is affected.
   Not corrected here.
4. **A first run left the schedule unsettled for the Core Collection**, because a second
   directory record without a frequency was read. Corrected before the numbers above.

## Limits

- The websites were read three months after the publication cut-off, so a statement
  added in between counts. Earlier copies of the sites were not kept.
- Site findings were wrong in about one of eight cases when checked in phase 3A, by
  Claude and not by a person.
- The schedule could be checked for 7 of 198 AJR-E journals.
- The simulated double check assumes independent errors. A site read wrongly is often
  wrong in several items.
- One metric year of PNCI, so no rating can be followed over time.
- Agreement between versions shows consistency, not validity. Bias by country and
  publisher size belongs to phase 7.
