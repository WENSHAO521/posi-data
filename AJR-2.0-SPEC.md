# AJR 2.0: early-stage rating, mature rating and the step between them

**Status: experimental (shadow).** AJR-E-1.2, AJR-M-1.2 and LIFECYCLE-1.1 stay
in force, the monthly ratings use them, and no published rating reads this
method. Not yet independently reviewed. The target is the edition of December
2027. Effective date: none.

Versions: `AJR-E-2.0-shadow.2`, `AJR-M-2.0-shadow.2`, `LIFECYCLE-2.0-shadow.2`.
Implementation: posi-engine `src/ajr2/`, `scripts/ajr2/`. First run and every
number behind the choices below:
[audits/next-generation-phase-3b-2026-12](./audits/next-generation-phase-3b-2026-12/README.md).
Run again on PNCI-2.0-shadow.3, with the same rules:
[audits/next-generation-retractions-2026-12](./audits/next-generation-retractions-2026-12/README.md).

## 1. Purpose and scope

AJR describes how well a journal is run for its stage of life. AJR-E is for
journals that cannot yet be measured by citations, AJR-M for those that can. It
is not a citation ranking and decides nothing about the Core Collection. The
rules read no publisher, country, title or database listing.

## 2. What changes from the versions in force

| | In force | 2.0 (shadow) |
|---|---|---|
| Stage | Months since first publication only | Months, five years of output, number of items, and measured citations |
| Citation in AJR-M | PCI 15, PCI-5 10, PNCI 10 | PNCI 35. The three were one signal counted three times |
| Site evidence | English and Chinese keywords | PQF 2.0 records: 18 languages, address and excerpt kept |
| Items that need a Crossref DOI | DOI resolution, Crossref metadata, deposit time, article sample | None earns points |
| Counted twice | Abstracts, references, licences, ORCID and author concentration, in two or three dimensions each | Each item once |
| Concentration of authors and institutions | 10 points, half of them given when nothing is known | Not scored; belongs to integrity monitoring |
| Not measured | Left out of evidence items, but a zero for schedule, continuity and citation | Never a zero anywhere; lowers the coverage |
| Result | A score | A score with the range its known errors allow |

## 3. Data

- Statements on the journal's site: [PQF-2.0](./PQF-2.0-SPEC.md) records.
- Output by date: the publication inventory of
  [CITATION-GRAPH-0.1](./CITATION-GRAPH-0.1-SPEC.md). Eligible items are those of
  the citation indicators, with or without a DOI.
- PNCI: [CITATION-INDICATORS-2.0](./CITATION-INDICATORS-2.0-SPEC.md).
- Subject category: the journal's primary category in
  [PSC-CROSSWALK-1.0](./PSC-CROSSWALK.md).
- Stated frequency: the registry record.

A rating has two dates. The **cut-off**, the last day of a month, holds for
publications, stage and schedule: nothing later is counted. The **site date** is the
day the website was read, which can be later, because a site cannot be read back in
time. Both are recorded.

## 4. Stages (LIFECYCLE-2.0)

The first rule that applies:

| Stage | Rule | Model |
|---|---|---|
| `unknown` | No dated eligible item in the inventory | none |
| `unobserved` | The inventory holds nothing of the last 24 months | none |
| `observation` | Under 12 months since the start | none |
| `early_stage` | Under 60 months | AJR-E |
| `mature` | 60 months or more, and all three conditions below | AJR-M |
| `transition` | 60 months or more, and a condition is missing. The reason is given | AJR-E |

**Conditions**

| | To become mature | To stay mature |
|---|---|---|
| Of the last five complete calendar years, those with an item | 5 | 4 |
| Items in the four years PNCI looks at | 30 | 20 |
| PNCI | has a value, with at least 20 journals in the category | the same |

- **Start** is the first item that two others follow within 24 months, so that one
  wrongly dated record does not make a journal old. The inventory keeps the
  earlier titles of a renamed journal under one record, so its start is that of the
  first title (seen for three of the four renamed journals in the lineage registry;
  the fourth was not looked up).
- **60 months** is the time PNCI's window needs: four years of items and one more
  to be cited in.
- **30 items**: with fewer, two halves of a journal's own items disagree too much
  about its PNCI (§ 9).
- **Two sets of limits** keep a journal near a limit from changing model each year.
- `transition` and `unobserved` are statements about the data, not the journal.
  Many journals in Chinese, Japanese, Persian and Korean are `unobserved` because
  the open indexes stopped receiving them.
- A change of stage changes the model. The score before and after is not a rise
  or a fall, and must be shown as two series.

## 5. Items and points

No new weights are introduced. Each item keeps the points it has in the version
in force; where an AJR-M-1.2 item bundled several criteria, its points are shared
equally. The score is the points obtained over the points settled, times 100.

| Part | Item | AJR-E | AJR-M |
|---|---|---:|---:|
| Governance | Aims and scope (PQF2-EG-1) | 2 | 2 |
| | Editorial board (EG-2) | 3 | 2 |
| | Peer review described (PR-1) | 4 | 1.5 |
| | Instructions for reviewers (PR-2) | 2 | 1.5 |
| | Complaints and appeals (CA-1) | 2 | 0.75 |
| Integrity | Publication ethics (PE-1) | 3 | 0.75 |
| | Corrections and retractions (CR-1) | 3 | 0.75 |
| | Plagiarism (RI-1) | 2 | 0.75 |
| | Authorship (AT-1) | 2 | 1 |
| | Conflicts of interest (CI-1) | 2 | 1 |
| | Research on humans or animals (RI-2) | 1 | 1 |
| | Data (DM-1) | 1 | 1 |
| | Artificial intelligence (AI-1) | 1 | 1 |
| Transparency | Fees (FT-1) | 2 | 2 |
| | Copyright or licence (CL-1) | 2 | 2 |
| | Access (CL-2) | 1 | 1 |
| | Publisher named (PA-1) | 1 | 1 |
| | Contact (PA-2) | 1 | 1 |
| | Instructions for authors (AT-2) | 1 | 1 |
| | Advertising and other revenue (FT-3) | 1 | 1 |
| Records | Machine-readable article pages (MD-1) | 2 | 2 |
| | Digital preservation (DP-1) | 2 | 2 |
| Stability | Frequency stated (RG-1) | 2 | – |
| | Schedule kept | 5 | 3 |
| | Continuity | 3 | 4 |
| | Even output | – | 4 |

**AJR-M = 0.35 × PNCI percentile + 0.65 × the score of the items above.** The
share of citation stays at 35 of 100, as in the version in force, so that removing
other items does not raise it. The percentile is taken in the journal's category
among all journals with a PNCI, by the formula of the Citation Ranking.

Rules for single items:

- **Site findings.** Verified: full points. Looked for and not found: none, which
  is not a finding against the journal. Pending: not settled.
- **Research on humans or animals** applies in medicine, biology, psychology,
  medical engineering, animal and veterinary science.
- **Schedule kept.** Share of the windows promised by the stated frequency that
  hold an item: 90% full, 75% four fifths, 60% two fifths, below that none. Does
  not apply to continuous or irregular publication. Not settled when the registry
  gives no frequency or most items carry a year only.
- **Continuity.** AJR-E: windows of 12 months since the start, five at most,
  counted back from the cut-off, that hold an item. AJR-M: the last five complete
  calendar years.
- **Even output.** One minus the variation of yearly output over its mean, after
  taking away the variation chance gives small numbers (Poisson) and a steady rise.
- **Gaps count only when confirmed.** A missing item may only be missing from the
  index. A gap lowers the score when the inventory holds at least 90% of the DOIs
  Crossref counts and at least 90% of the items have a Crossref DOI. Otherwise it
  is not settled.

Shown beside a rating and never scored: early citations (PCS) of journals in
AJR-E, the share of PNCI from the journal's own citations.

## 6. Status and coverage

Coverage is the points settled over the points that apply.

| Status | When | Score |
|---|---|---|
| `STANDARD` | Coverage 80% or more | yes |
| `PROVISIONAL` | Coverage 60% to under 80%; 10 to 19 items (AJR-E); PNCI provisional (AJR-M) | yes |
| `INSUFFICIENT_DATA` | Coverage under 60%; nothing settled in governance, integrity, transparency or stability; under 10 items (AJR-E); no PNCI (AJR-M) | no |

There is no AJR-M score without a PNCI: leaving the part out would raise most
scores. `short_history` marks a journal under 24 months. `Verified` is never given
automatically.

## 7. Range

`range` shows what the known errors of the inputs could change: one site finding in
eight was wrong when PQF 2.0 was checked by hand, and PNCI has an interval. It takes
errors as independent and equally likely in both directions, is about 1.96 standard
deviations each way, and is not a confidence interval of a journal's quality.

Letters follow AJR-RATING-1.0 here only so that they can be compared. **The nine
letters are finer than the data allow** (§ 9) and must not be used with this method.

## 8. Self-citation and retraction

As in CITATION-INDICATORS-2.0: a journal's own citations count in PNCI, and
retracted items stay in the denominator with the citations they had before they were
taken back. Neither changes any other part. Notices of corrections and retractions are
not items, in PNCI or in the output of a journal. A confirmed integrity suppression still replaces the whole result
([PJR-SPEC](./PJR-SPEC.md) § 9).

## 9. Verification

First run: 175,540 journals placed in a stage, 11,766 of them unknown, 711 with site records, 387 with a
score. Cut-off 30 September 2026.

| Question | Finding | Consequence here |
|---|---|---|
| Are PCI, PCI-5 and PNCI three signals? | Rank correlations 0.93 to 0.95 in 52,874 journals; variance inflation 9 to 15 | PNCI alone. Points change by 1 of 35 (median) |
| How many items does a PNCI need? | Agreement of two halves of a journal: 0.79 at 10 to 19 items, 0.86 at 20 to 29, 0.91 at 30 to 49 | 30 items to enter |
| Do two sets of limits help? | Journals that change model and back within two years, 2019 to 2025: 2,576 with one limit, 75 with two | Two sets |
| Does citation weigh 35%? | Its points are 35 of 100 but it makes 65% of the differences between journals. About 19 points would make 35% | **Open decision** |
| Are nine letters justified? | The range stays within one letter for 3 of 387 journals. Two simulated checks agree on the letter for 26% (AJR-E) and 38% (AJR-M) | Letters not to be used |
| Does AJR-E tell journals apart? | Hardly: median 93, and 57 of 198 score 100 | **Open decision:** a coarser scale, or the parts without a total |
| Can the two models be ranked together? | The same 184 journals: rank correlation 0.62, AJR-M 11 points lower (median) | Never in one list or one series |

## 10. Limitations

- AJR-E is mostly a record of what a journal states on its website. It does not see
  whether the statement is followed.
- A third of the sites could not be read automatically; their journals get no score.
- The schedule could be checked for 7 of the 198 journals with an AJR-E score, all in
  the Core Collection; the directory rarely holds a frequency.
- For continuous publication, and where the registry gives no frequency, stability
  says little: nearly every journal that is still publishing gets full points.
- PNCI favours journals whose works have DOIs, because others are rarely seen as
  cited. Those journals stay in `transition` and get AJR-E instead of a low score.
- The points come from the versions in force and have no recorded basis there either.
- One metric year only, so a score cannot yet be followed over time.

## 11. Before it can come into force

- Independent review, and accuracy of the site findings measured by people.
- A decision on the citation share (§ 9) and on a coarser scale than nine letters.
- How conference papers and self-citations count in PNCI.
- A rule for confirmed integrity cases from the integrity phase.
- Notice to journals; the operator's approval, with the register steps of
  [GOVERNANCE-1.0](./GOVERNANCE-1.0.md) § 1.

## 12. Version history

| Version | Date | Change |
|---|---|---|
| shadow.1 | 2026-12-31 | First shadow version |
| shadow.2 | 2026-12-31 | Items and PNCI from CITATION-INDICATORS-2.0-shadow.3. Rules, points and limits unchanged; the numbers of § 9 are those of shadow.1 |
