# POSI Evaluation Governance 1.0

> **Status: in force from the merge of this document.** It changes no formula,
> weight, threshold or published value. **No POSI method or result has been
> independently reviewed yet.**

This document says who may change a POSI evaluation, how the conflict of
interest of its operator is handled, and what an independent review is. The
records it describes are in `governance/` and are checked by posi-engine on
every pull request to this repository.

## 1. Registers

| Register | File |
|---|---|
| Methods: definition, formula, window, population, data rules, versions, known limitations | `governance/methodologies.json` |
| Related parties | `governance/related-parties.json` |
| Decisions made by people | `governance/decisions.jsonl` (append-only) |
| Independent reviews | `governance/reviews.jsonl` (append-only) |
| Review status of every method and result layer | `governance/review-status.json` (generated) |
| Criteria and weights | the specification named in each method's `spec` |
| Subject classification | `taxonomy/psc/`, [PSC-CROSSWALK.md](./PSC-CROSSWALK.md) |
| Data sources and their terms | posi-engine `src/sources/capabilities.json` |

A method is `experimental`, `in_force` or `retired`. Experimental results are
never published as official. To put a new version in force: register it as
experimental, move the posi-engine constant to it, then mark it in force and
list the old version under `previous_versions`. Marking it in force needs a
decision record (§ 4). The steps are in [RELEASE-RUNBOOK.md](./RELEASE-RUNBOOK.md).

## 2. Related parties

A related party is an organisation that operates, funds, controls or is a
publishing partner of POSI and whose journals POSI evaluates. The operator
must add one before, or in the same change as, the first evaluation of its
journals. Two are registered: Panorama Scholarly Group (operator) and Asia
Technology Research Institute (publishing partner).

Every page or report that shows an evaluation of a related party's journal
names the relationship and the review status.

## 3. Equal treatment

- One set of formulas, weights, thresholds, evidence rules and comparison
  groups applies to every journal. No rule may depend on who publishes it.
- posi-engine's `test/equal-treatment.test.mjs` enforces this: the scoring
  functions fail if they read a journal's publisher, title, website or
  country, and no source file may name a related party.
- A publisher-wide policy entry (`evidence/publishers/`) for a related party
  needs a decision record. There is none.

Equal rules do not prove equal effect. A rule can suit the operator's journals
better than others without naming them. That question belongs to the
independent review (§ 5).

## 4. Changes to published evaluations

Scores are computed, never typed in. A published evaluation changes in one of
two ways:

1. **A routine run**: the monthly AJR rerate, the PQF review and the yearly
   ranking, on methods in force.
2. **A recorded decision**: one line in `governance/decisions.jsonl` naming the
   journals, the fields, the evidence and who decided. When a related party's
   journal is concerned, it also says how the conflict was handled.

On each pull request `check-evaluation-changes.mjs` compares the Core
Collection, the published editions, the release manifests and the registers
with the base, and fails for any change that neither covers. Published
editions are not edited in place, and a method's rules do not change without a
new version.

The register starts on 2026-12-31. The two decisions of 2026-12-23 were added
in retrospect; earlier changes are in the git history only.

**Limits.** The check runs on pull requests. A repository administrator can
still push to the default branch directly, as the yearly ranking import and
the APC extraction do, and can merge against a failed check. It recognises a
routine run by its branch name. The git history shows such changes; it does
not prevent them.

## 5. Independent review

**Scope.** A review covers a method version, the results of the related
parties' journals in one layer (PQF, AJR or Citation Ranking), or a decision,
such as an appeal.

**Reviewer.** A person with knowledge of scholarly publishing or
scientometrics who, now and in the three years before:

- was not employed or paid by a related party;
- had no editorial role in a related party's journal;
- has no financial interest in the outcome; and
- did not design the method under review.

The reviewer states this in writing and agrees to be named. An automated
system, an AI system included, cannot be the reviewer. A reasonable fee may be
paid if it does not depend on the outcome and is stated in the report.

**Materials.** posi-engine's `build-review-package.mjs` lists every Core
Collection result, marks the related parties and recomputes the AJR-E ratings
from the stored evidence. The first package is
[audits/governance/review-package-2026-12](./audits/governance/review-package-2026-12/README.md).

**Questions the report answers.**

1. Do the published results follow from the stated method and evidence?
2. Was any journal treated differently from the stated rules?
3. Does any rule favour the related parties' journals without naming them?
4. Is the evidence sufficient to answer questions 1 to 3?

**Outcome.** `confirmed`, `confirmed_with_findings` or `not_confirmed`. The
report is published whatever it says, unedited. POSI answers each finding in
the register. An unanswered major finding counts as not confirmed.

**Validity.** One year, and only for the exact versions reviewed.

**Wording.** Without a valid review, POSI says "not yet independently
reviewed". It does not call a method or result verified, audited, validated or
independently reviewed.

## 6. Appeals

A publisher can appeal a certification decision, warning, suspension,
delisting or score by writing to posi@panorama-sg.com with evidence. The
appeal is checked again against the published method and the outcome is
recorded as a decision (`appeal_outcome`). Until an independent reviewer has
been appointed, appeals are decided by the operator, and the answer says so.

## 7. Integrity findings

A statistical anomaly is a reason to look, not a finding of misconduct. No
metric is withheld and no journal removed on an anomaly alone; that needs a
decision with evidence. Withholding applies to the whole metric. Scores are
never lowered by an undisclosed penalty.

## 8. Changelog

- **GOVERNANCE-1.0** (2026-12-31): initial version.
