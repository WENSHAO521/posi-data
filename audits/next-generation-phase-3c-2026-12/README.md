# Next Generation, phase 3C: PCI, PCS and PNCI from citation relations (2026-12-31)

First shadow run of [CITATION-INDICATORS-2.0](../../CITATION-INDICATORS-2.0-SPEC.md)
for metric year 2025, on the citation graph of phase 2 (OpenAlex snapshot of 14
October 2026 and OpenCitations). **No published value was changed.** Not yet
independently reviewed. Values of single journals are not published.

Files: `summary.json` (the run), `validation.json` (every comparison below),
`one-source.json` (lookup of relations at Crossref).

## Result

175,540 corpus journals are in the graph; 16,790 more are in no source.

| | Standard | Provisional | Insufficient data | Not applicable |
|---|---:|---:|---:|---:|
| PCI | 70,190 | 15,089 | 20,647 | 69,614 |
| PCI-5 | 82,158 | 13,663 | 28,212 | 51,507 |
| PCS-2.0 | 84,085 | 12,757 | 21,981 | 56,717 |
| PNCI-2.0 | 77,707 | 15,701 | 25,307 | 56,825 |

Most journals without a value published nothing eligible in the years. PCI was
published for 991 journals until now. 19,177 journals get a PNCI that had none in
the 2026 edition; 2,408 ranked ones get none here.

## Against the published values

Percentile shift: how far a journal moves within its published category. Same
quarter: share of journals that stay in the same quarter of it. These are not
quartiles of a ranking.

| Compared with the published value | Journals | Rank correlation | Median ratio | Median shift | 90% shift less than | Same quarter |
|---|---:|---:|---:|---:|---:|---:|
| PCI, every scholarly citation | 991 | 0.998 | 1.01 | | | |
| **PCI-2.0** | 980 | 0.992 | 0.94 | | | |
| PCI-5 (published numerator complete) | 638 | 0.988 | 0.93 | | | |
| PCS, published window, every scholarly citation | 47,690 | 0.956 | 1.28 | 2.9 | 14.5 | 80% |
| **PCS-2.0** | 44,790 | 0.930 | 0.79 | 4.1 | 19.5 | 74% |
| PNCI, published method on the new data | 47,690 | 0.957 | 1.12 | 2.8 | 14.7 | 81% |
| and the new window | 47,680 | 0.910 | 1.16 | 4.8 | 22.3 | 71% |
| **PNCI-2.0** (and subjects of publications) | 42,540 | 0.887 | 1.29 | 6.0 | 24.0 | 68% |

- **PCI agrees.** Counting the same citations as OpenAlex does gives the published
  values. PCI-2.0 is 6% lower because books, conference papers and other works
  outside journals no longer count as citing works.
- **The change of data matters for PCS and PNCI.** The published values use
  Crossref totals. The graph also has citations whose references were not
  deposited with a DOI. For journals in Indonesian the median PCS is 3.2 times the
  published one in the same window, in English 1.2 times.
- **Denominators differ.** Crossref calls meeting abstracts and letters journal
  articles. Some medical journals have a tenth of the published number of items
  here and a PCS several times higher.
- **For scale:** from one year to the next PCI-2.0 keeps 70% of journals in the
  same quarter and PCS-2.0 77%. The change of method moves journals about as much
  as one year does, so the two versions must not be joined into one series.

## Checks

- **Recount.** All citations of one thirty-second of the works were counted again
  from the raw relations, without the phase 2 totals: 7,922,220 citations in
  1,710,897 cells, no difference.
- **Reference code.** The SQL gives the results of a plain implementation on 6,000
  random works with every special case.
- **Repeat.** An earlier build run twice gave identical files. The final build adds
  one diagnostic field and leaves every comparison the same.
- **Scale.** The mean normalized value of the comparison population is 1.

## Choices and what they do

| Choice | Effect |
|---|---|
| Citing works in journals only, or every scholarly work | Rank correlation 0.994; 93% in the same quarter. All citations are 5% to 44% more by field, most in computer science (P1.02) |
| With or without journal self-citations | Median rate 5%, 90th percentile 22%; 92% in the same quarter; 627 of 38,110 journals over half |
| Subject of the publication, or of its journal | Rank correlation 0.966; 90% in the same quarter |
| Several subjects by weight, or the first only | 0.9997; almost no effect |
| Level 2 categories, or 130 disciplines | 0.986; 90% in the same quarter |
| PSC categories, or OpenAlex subfields | 0.979; 86% in the same quarter |
| Retracted items | 36,930 items in the PCS window; 178,700 citations not counted, of every year held |
| Suspected duplicates left out | 157,700 items, 48,580 citations |
| Conference papers not counted | 273 serials made mostly of them, of preprints or of chapters get no PCS. Counting them would give 648 more a value |

**Coverage limits.** If a tenth of a journal's citations is hidden, its PNCI
percentile falls by 2.4 (median); a quarter hidden, 6.5; half, 15.1, and by 22 for
one journal in ten. The last is more than a year's change in PCS-2.0 (15.7 for one
in ten), so a value is withheld under 75% rather than under the 50% of the brief.
This assumes that hidden works are cited like the others.

**Small journals.** Without its most cited item, the PNCI of a journal with 10 to
19 items falls by 43% (median), with 1,000 or more by 1%. The interval of the
former spans a factor of 8.7. Drawn from 300 large journals, intervals that should
hold the true mean 95% of the time did so 80% of the time at 20 items, 86% at 50
and 89% at 200. Bootstrap intervals did no better.

**Comparison groups.** 97 of the usable groups have a standard error over 10%, but
they hold 19,488 of 22.5 million items.

## Problems found

1. **Citations of books land on their reviews.** OpenAlex matches some references
   by title. A journal of book reviews then receives the citations of the reviewed
   books, and some small journals those of a namesake. References looked up at
   Crossref, where the publisher deposited a list:

   | Citations known from OpenAlex alone | Confirmed | Not confirmed |
   |---|---:|---:|
   | Journals under 80% | 167 | 2 |
   | Journals at 80% or more | 27 | 9 |

   Such journals are marked provisional (861 for PCS, 1,499 for PNCI). No
   citation was removed.
2. **Self-citation carries some journals up** where few citations are expected. In
   the top 5% of their category 23 of 2,520 journals owe over half of their PNCI to
   themselves, 21 of them in the social sciences and humanities. This is a matter
   for the integrity phase, not evidence of misconduct.
3. **Item counts can be far off.** 353 of 47,820 officially ranked journals have
   under half of the published number of items here, 140 of them still with a value;
   893 have over twice as many, 494 of them as standard. The inventory check looks
   for missing items only.

## Who gets a value

PNCI by main language of the journal (at least 200 journals): Polish 88%, German
87%, Indonesian 86%, English 79%, Spanish 71%, Portuguese 70%, Chinese 59%,
Persian 47%, **Thai 6%**. Works without a DOI are rarely seen as cited, and their
journals get no value rather than a zero. The same holds for many Japanese and
Korean journals, which are often listed without a language.

**Conflict of interest.** 14 Core Collection journals are published by Panorama
Scholarly Group, which operates POSI, and 3 by Asia Technology Research
Institute, a publishing partner. Rules are the same for all; no rule reads a
publisher. Most of these journals are too young for the windows:

| Publisher | Journals | PCI | PCS-2.0 | PNCI-2.0 |
|---|---:|---:|---:|---:|
| Operator | 14 | 0 | 5 | 0 |
| Partner | 3 | 2 | 3 | 2 |
| Others | 15 | 0 | 10 | 0 |

## Limits

- One metric year for PNCI. Its year before would need citing works of 2020, which
  the graph does not hold.
- Of 158,242 journals in the 2026 edition, 2,262 have no successor in this corpus,
  and 15 lead to a journal already matched.
- Subjects of publications have not been checked by a person.
- Agreement with the published values shows consistency, not validity. Bias by
  country, publisher size and discipline belongs to phase 7.
