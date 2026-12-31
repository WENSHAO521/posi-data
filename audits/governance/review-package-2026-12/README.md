# Review package, December 2026

Materials for the independent review defined in
[GOVERNANCE-1.0.md](../../../GOVERNANCE-1.0.md) § 5. **The review has not taken
place.** Nothing here is a finding of independence or fairness; POSI prepared
it itself.

- `results.csv`: PQF and AJR results of the 32 Core Collection journals, with
  the relationship of each to POSI and whether its AJR-E result was reproduced.
- `summary.json`: the same by relationship.

Rebuild from posi-engine:
`node scripts/governance/build-review-package.mjs <posi-data> --out <dir>`

## What was checked

**AJR-E: reproducible.** All 32 published results (19 ratings and 13 journals
without one) were recomputed from the evidence in `evidence/` and are
identical: status, total, sub-scores and rating.

**PQF: not reproducible from this repository.** Only the six factor scores are
stored, not the pages or registry answers behind them. A reviewer has to
collect the evidence again, and the pages may have changed since.

**Rules.** The scoring functions do not read a journal's publisher, title,
website or country (posi-engine `test/equal-treatment.test.mjs`).

## What a reviewer should look at first

| Relationship | Journals | PQF mean | PQF median | PQF below 70 | AJR-E rated | AJR-E median |
|---|---|---|---|---|---|---|
| Operator | 14 | 84.7 | 86 | 0 | 7 | 87.8 |
| Partner | 3 | 78.0 | 82 | 1 | 3 | 73.31 |
| None | 15 | 65.5 | 68 | 8 | 9 | 61.33 |

The operator's journals score higher. These figures do not say why. The groups
are small and nearly every journal shares its website and policy pages with
its publisher's other journals, so the journals are not independent
observations. Two explanations need to be separated: the operator's journals
publish more of what the criteria ask for, or the criteria describe what the
operator's journals publish. The largest gaps are in journal transparency (24.0
against 14.2 of 25) and editorial governance (19.7 against 14.0 of 20), which
PQF scores by keywords on the journal's website.

Suggested sample: all 17 related journals, and all 15 others as comparison.
