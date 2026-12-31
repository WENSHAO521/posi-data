# PQF 2.0: Publication Quality Framework

> **Status: experimental (shadow). Not in force.** PQF 1.0
> ([POSI-EVAL-1.0](./POSI-EVAL-1.0-SPEC.md) § 2) still decides certification.
> No PQF 2.0 result is published as official. Not yet independently reviewed.
> Version `PQF-2.0-shadow.1`, 2026-12-31. Effective date: none.

## 1. Purpose

PQF asks whether a journal states publicly how it is governed. It does not
measure citation impact, rank journals, or say that a stated policy is
followed. PQF 2.0 replaces points with one evidence record per criterion.

## 2. Scope

Any journal with a public website, whatever its publisher, country, language,
access model or identifiers. The same rules apply to the operator's own
journals ([GOVERNANCE-1.0](./GOVERNANCE-1.0.md) § 3). The publisher's name is
used only to recognise it on the journal's pages.

## 3. What changes from PQF 1.0

| | PQF 1.0 (in force) | PQF 2.0 (shadow) |
|---|---|---|
| Result | 0 to 100 points in six weighted factors | A status for each criterion; no points, no weights |
| Evidence | Not stored | Address, excerpt, page hash and time for every finding |
| Languages | English and Chinese keywords | 18 languages |
| DOI and databases | Crossref and OpenAlex records carry points | Not part of the outcome |
| Nothing found | Same as not met | Kept apart from "could not be checked" and from "confirmed non-compliant" |

There are no weights because none could be justified: PQF 1.0's have no
recorded basis, and equal, entropy, AHP or learned weights would be untested.

## 4. Criteria

Classes:

- **mandatory**: a "must" in the *Principles of Transparency and Best Practice
  in Scholarly Publishing* (COPE, DOAJ, OASPA, WAME; version 5, 29 October
  2026, https://doaj.org/bestpractice). Apart from the ethics policy, DOAJ's
  guide also lists the item as basic website information.
- **recommended**: other items. Reported, never part of the outcome.
- **informational**: technical observations. Never part of the outcome.
- **critical**: integrity concerns. Only a person can raise one, with evidence.

The column "Principles" gives their own wording. The choice of the mandatory
set is POSI's, and § 9 gives its effect.

| ID | Dimension | Class | Principles | Definition |
|---|---|---|---|---|
| PQF2-EG-1 | editorial governance | mandatory | must | The aims and scope of the journal are stated. |
| PQF2-EG-2 | editorial governance | mandatory | must | The editors or the editorial board are listed. |
| PQF2-EI-1 | editorial independence | recommended | should | How editorial decisions are kept independent of the owner, of fees and of the editors’ own submissions is stated. |
| PQF2-PR-1 | peer review transparency | mandatory | must | The peer review or editorial review process is described. |
| PQF2-PR-2 | peer review transparency | recommended | should | Instructions for reviewers are public. |
| PQF2-PE-1 | publication ethics | mandatory | must | A publication ethics or misconduct policy is stated. |
| PQF2-RI-1 | research integrity | recommended | must | A plagiarism policy is stated. |
| PQF2-RI-2 | research integrity | recommended | must, where relevant | Requirements for research on humans or animals are stated, where the field needs them. |
| PQF2-AT-1 | author transparency | recommended | must | Authorship requirements are stated. |
| PQF2-AT-2 | author transparency | recommended | not stated | Instructions for authors are public. |
| PQF2-FT-1 | financial transparency | mandatory | must | Author fees are stated, or it is stated that there are none. |
| PQF2-FT-2 | financial transparency | recommended | should | The conditions of fee waivers are stated, where fees are charged. |
| PQF2-FT-3 | financial transparency | recommended | should | Advertising or other revenue is stated. |
| PQF2-CL-1 | copyright and licensing | mandatory | must | The copyright or licence terms of articles are stated. |
| PQF2-CL-2 | copyright and licensing | recommended | must, where access is restricted | How readers get access is stated. |
| PQF2-DP-1 | digital preservation | recommended | should | Long-term preservation of the content is stated. |
| PQF2-RG-1 | publication regularity | recommended | should | The publication frequency is stated. |
| PQF2-CR-1 | correction and retraction | recommended | should | A correction or retraction policy is stated. |
| PQF2-CA-1 | complaints and appeals | recommended | must | A process for complaints or appeals is stated. |
| PQF2-CI-1 | conflict of interest | recommended | must | A conflict of interest policy is stated. |
| PQF2-DM-1 | data and materials | recommended | should | A data sharing or availability policy is stated. |
| PQF2-AI-1 | ai disclosure | recommended | must | A policy on the use of artificial intelligence is stated. |
| PQF2-PA-1 | publisher accountability | mandatory | must | The owner or publisher is named. |
| PQF2-PA-2 | publisher accountability | mandatory | must | Contact details are given. |
| PQF2-MD-1 | metadata quality | informational | not stated | Article pages carry machine-readable metadata. |
| PQF2-MD-2 | metadata quality | informational | not stated | A persistent identifier scheme is visible. |
| PQF2-AC-1 | accessibility | informational | should | The home page declares its language and adapts to small screens. |
| PQF2-X-1 | critical integrity | critical | must | The journal claims a database listing, metric or membership it does not hold. |
| PQF2-X-2 | critical integrity | critical | must | The journal imitates another journal’s identity. |
| PQF2-X-3 | critical integrity | critical | must | Editors are listed who did not agree to serve. |
| PQF2-X-4 | critical integrity | critical | must | The stated peer review was not carried out. |

The evidence each criterion needs is in posi-engine `src/pqf2/criteria.mjs`.

## 5. Statuses

| Status | Meaning |
|---|---|
| `verified` | The statement was found; the record says where |
| `no_public_evidence` | The site was read and nothing was found. Not a violation |
| `confirmed_noncompliant` | A reviewer confirmed a problem, with evidence |
| `not_applicable` | A reviewer decided the criterion does not apply |
| `pending_verification` | Not settled; the reason is recorded |

The automated check can only set `verified`, `no_public_evidence` and
`pending_verification`.

**Missing data.** A site that refuses, fails, forbids robots or needs a browser
is pending, never absent. So are a policy in a PDF or on another website, a
language without wording, a passing mention, and a site where fewer than three
inner pages could be read.

## 6. Outcome

The first rule that applies, on the mandatory criteria:

1. A critical concern or a mandatory criterion is confirmed non-compliant: **Not Eligible**.
2. A mandatory criterion has no public evidence: **Insufficient Evidence**.
3. A mandatory criterion is pending: **Review Required**.
4. All are verified: **Eligible**.

An automated run can never reach Not Eligible.

## 7. How evidence is found

The journal's home page and up to 25 further pages of its own section are read,
keeping to robots.txt. Links are followed when their wording names a criterion.
Evidence is a statement in the text, a headed section, or a page about the
subject. These do not count: menu entries, the journal's own name, cookie and
privacy notices, the stock text of Open Journal Systems, and pages of other
journals on the same platform.

## 8. Review, appeal and expiry

- A reviewer's decision names the reviewer, the date and the reason, and gives
  an evidence address when it verifies a criterion or finds against the journal.
- A journal can appeal. The criterion is then pending until **another**
  reviewer decides. All entries stay in the record's history.
- Evidence expires after 365 days. A confirmed non-compliance stays until a
  reviewer changes it.
- An automated check is not an independent review.

The rules are implemented and tested. No reviewer has been appointed and no
decision exists.

## 9. Verification

December 2026, 282 journals drawn at random within language groups, none of
them used to write the wording
([audit](./audits/next-generation-phase-3a-2026-12/README.md)):

- Records of a finding that were right: 71 of 80 mandatory, 69 of 80 recommended.
- Records of "nothing found" that the pages read supported: 34 of 39.
- These counts were made by the AI system that wrote the method. They are not
  an independent check. The errors seen were corrected afterwards, and the
  accuracy after correction has not been measured on new journals.
- With every unconditional "must" of the Principles as mandatory (13 instead of
  8), 45 journals instead of 113 would be eligible, of 192 read.

## 10. Limitations

- It reads statements, not practice.
- About a third of the sampled sites could not be read automatically. None of
  the 14 Persian journals could, so Persian is untested on real sites.
- Chinese and Japanese sites often left criteria open: they show policies in
  scripts, images or other pages.
- Journals of large publishers whose policies sit on another website stay open.
- About one finding in ten was wrong. No result should decide on a journal
  without a person.

## 11. Before it can come into force

An independent review; accuracy measured by people on new journals; a decision
on the mandatory set; reviewers for pending records; notice to journals; the
operator's approval, with the register steps of GOVERNANCE-1.0 § 1.

## 12. Version history

| Version | Date | Change |
|---|---|---|
| PQF-2.0-shadow.1 | 2026-12-31 | First shadow version |
