# Next Generation: when no citation means zero (2026-12-31)

[Phase 4C](../next-generation-phase-4c-2026-12/README.md) found that journals whose
DOIs are mostly registered outside Crossref stand 28 percentile points below
comparable ones, and could not say how much of this is missing data. This is the
answer, the change it led to
([CITATION-INDICATORS-2.0](../../CITATION-INDICATORS-2.0-SPEC.md) § 5, shadow.2), and
the benchmark and ranking made again with it. **No published value was changed.** Not
yet independently reviewed. No journal is named.

Files: `recall.json` (the measurement), `indicators-summary.json`,
`indicators-validation.json`, `ranking-summary.json`, `ranking-validation.json`,
`comparison.json` (before and after). Snapshot:
[GB-2025-shadow.2](../../benchmarks/GB-2025-shadow.2/manifest.json).

## Four things to know first

1. **"Registered outside Crossref" was mostly wrong.** OpenAlex finds 608,084 DOIs of
   items of 2020 to 2025 in neither Crossref nor DataCite. doi.org knows no such DOI
   for 428,250 of them (70%). The journals print them, but they were never registered,
   or not under that spelling.
2. **The agency is not the cause.** Items with a DOI at mEDRA, ISTIC, KISTI, CNKI,
   Airiti or JaLC, taken together, are found cited 80% as reliably as those at
   Crossref. At DataCite it is 58%, with an unregistered DOI 55%.
3. **Uncited items of the last two kinds are no longer counted as zeros.** 2,156
   journals lose their shadow rank, because too few of their items can be observed.
   None gets a higher value for its kind of DOI.
4. **Missing citations explain only a part of the gap that can be measured.** The
   rest may be real, or lie in citations that no source used here sees.

## The measurement

Semantic Scholar (used with thanks; only totals are kept) was asked which works cite
26,762 items drawn at random. For each relation whose citing article is in the
inventory, the citation graph was searched.

| Kind of DOI | Items asked | Known there | Relations | In the graph | Citing article's references known: in the graph | Against Crossref (95% range) |
|---|---:|---:|---:|---:|---:|---:|
| Crossref | 6,680 | 96% | 11,469 | 82% | 94% | 100% |
| Another agency | 4,082 | 79% | 3,555 | 70% | 75% | 80% (73 to 87) |
| DataCite | 8,000 | 10% | 851 | 48% | 60% | 58% (46 to 68) |
| Unregistered | 8,000 | 34% | 3,514 | 45% | 66% | 55% (51 to 59) |

- The limit is 75%, the coverage under which the method already gave no value.
  DataCite and unregistered DOIs fail in all of 1,000 redraws of the journals. The
  other agencies pass in 92% of them, so **their pass is likely, not certain**.
- An earlier sample, drawn from ranked journals and Crossref journals of the same
  country, language, category and size, gave the same order: 88%, 65% and 52%.
- Why it happens: OpenCitations links by DOI, and has almost no citation to an
  unregistered one (0.2% of those known). Everything then depends on OpenAlex matching
  the title. Many DOIs at DataCite belong to a copy in a repository, and authors cite
  the article without that DOI; that explanation was not tested.
- Semantic Scholar knows only 10% of the DataCite items. Those it does not know are
  probably harder to find for every source, so the true recall may be lower.
- It is no truth either: it reads Crossref too and makes its own errors. They touch
  all kinds, but not necessarily alike.
- 40 of the unregistered DOIs were looked up again in the Handle System. None exists.

## How much of the gap is missing data

Median distance in percentile points to Crossref journals of the same country,
language, category and size, in the ranking of phase 4C:

| Most items have | Ranked | Compared | Distance | If found as well as Crossref | Ranked now |
|---|---:|---:|---:|---:|---:|
| a DataCite DOI | 736 | 480 | −21 | −14 | 9 |
| an unregistered DOI | 844 | 754 | −35 | −29 | 15 |
| a DOI at another agency | 427 | 197 | −18 | −16 | 421 |

The fifth column divides each value by the measured recall. It explains 2 to 8 points.
That is likely too little for the first two rows: a journal without any known citation
(25% and 29% of them) stays at zero whatever it is divided by, and the recall of the
items unknown to Semantic Scholar is not in it. The estimate is for this table only.
**No value is corrected with it**, since it would credit all journals of a kind with
citations nobody has seen.

For other agencies 17 points remain in the new ranking (190 journals compared), and
the measured recall does not account for them. It may be a real difference. It is left
as it is, and not reported as a finding about these journals.

## What changes

| | shadow.1 | shadow.2 |
|---|---:|---:|
| Journals with a PCI | 85,279 | 81,922 |
| with a PCS-2.0 | 96,842 | 92,221 |
| with a PNCI-2.0 | 93,408 | 89,581 |
| Benchmark journals | 58,628 | 56,471 |
| Ranked | 58,588 | 56,432 |

- All 2,156 leave the ranking for `citations_not_observable`: 60 from Q1, 230 from Q2,
  465 from Q3 and 1,401 from Q4. Nobody joins.
- **The 56,432 that stay keep their order.** They fall by 0.9 points (median), nine in
  ten by 2 or less, because low values left below them. 96% keep their quartile, none
  moves by two, 98% keep their zone.
- Against the published edition of 2026 nothing much changes: 65% keep their quartile
  (64% before), among 35,188 journals ranked in both.

**Who loses.** The rule is equal, its effect is not. Share of active journals that are
in the benchmark: Africa 42% to 38%, South-East Asia 45% to 42%, Latin America 45% to
44%, Western Europe 61% to 59%, North America 52% to 52%. Share of journals with a
PNCI by main language: Persian 47% to 18%, Italian 74% to 52%, German 87% to 78%,
English 79% to 77%.

A withheld value is not a low one, but it is still a loss for these journals. For
1,988 of them at least half of the items of 2021 to 2024 have unregistered DOIs, which
the publisher can mend by registering them.

## Choices

- **One limit for all kinds**, set before the measurement (phase 3C), not a list of
  agencies. The kinds are measured again with every new graph.
- **Small agencies together.** Measured one by one they are too few.
- **Not chosen:** dividing by the recall (invents citations); leaving things as they
  were (states zeros that are not known); leaving out these journals by agency.
- **Retractions apart.** The register of
  [phase 5A](../next-generation-phase-5a-2026-12/README.md) was not taken up here: it
  needs all relations counted again and changes values of other journals, so the two
  effects could not be told apart in one version. It remains the next change.

## Checks

- The run of phase 3C was repeated first and gave the same SHA-256. The new run done
  twice gives the same file.
- The snapshot was derived again from its journal list; ranks were counted again in
  SQL without a difference.
- The SQL and a plain implementation agree on 6,000 random works with every kind of DOI.
- A failed lookup at doi.org is never read as "does not exist". 53 DOIs got no
  usable answer and 40 with a comma cannot be asked for; they count as unknown.

## Conflict of interest

None of the 14 Core Collection journals of the operator, Panorama Scholarly Group, had
or has a rank. Of the 3 of Asia Technology Research Institute, a publishing partner of
POSI, one was ranked provisionally and one had a position; now none has either, as two
lost their PNCI. The rule does not read a publisher.

## Limits

- One graph, one outside source, one day.
- In journals of "another agency" 84% are provisional, mostly as their items lie in
  one or two years or are few.
- The shadow AJR (phase 3B) and the citation signals (phase 5B) still rest on
  shadow.1. They have to be run again before they are used further.
- The sample was drawn when a third of the DOIs had been looked up, in an order that
  mixes prefixes. A new run draws other items.
