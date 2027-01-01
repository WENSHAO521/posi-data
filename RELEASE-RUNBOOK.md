# Release runbook: candidates, migration, rollback and restore

How a new method version comes into force, how a POSI-R release is made, and how either is
taken back. It changes no method. Every step marked **owner** needs the operator's decision;
none of them happens by itself.

## 1. Three things that are not the same

| | Where | Meaning |
|---|---|---|
| Shadow result | `audits/`, `benchmarks/` | Computed beside the version in force. Never published as official. |
| Candidate | `release-candidates/POSI-R-<year>.<n>-rc.<m>/` | Versions, checksums and open conditions at one commit. Not a release. |
| Release | `releases/POSI-R-<year>.<n>/manifest.json` | Made by the owner ([POSI-R-1.0](./POSI-R-1.0-SPEC.md)). Never edited. |

A candidate is checked with posi-engine's `scripts/release/candidate.mjs check`. A proposed
version is **ready** when its name is final, posi-engine has its constant, an independent review
confirms it ([GOVERNANCE-1.0](./GOVERNANCE-1.0.md) § 5) and nothing is left open in `plan.json`.
A version that is not ready stays shadow; the release goes out without it.

**The switch** is `status` in `governance/methodologies.json`. Three places refuse a version
that is not in force there: the check on pull requests, `publish-data-snapshot.mjs`, and the
website's build.

## 2. Putting a version in force

One method at a time, each step its own pull request, in this order. PCI, PNCI, subjects, the
benchmark and the ranking rest on one another and move together.

1. **posi-data:** register the final version (no "shadow" in the name) as `experimental`.
   Extend the schemas so that the old and the new version are both valid.
2. **Website and posi-data-delivery:** read and describe both versions: `src/lib/evaluation/rules.ts`,
   the versions listed in `scripts/sync-live-data.mjs` and `scripts/build-downloads.mjs`, and
   the methodology text in every language. Nothing visible changes yet.
3. **posi-engine:** point the method's constant at the new version.
4. **owner:** decide. Add a line to `governance/decisions.jsonl` (kind `method_in_force`, path
   `governance/methodologies.json`) and, in the same pull request, mark the version `in_force`
   and the old one `retired`, or list the old one under `previous_versions`.
5. Compute the results and publish them as a **new** edition.
6. Announce it, and say that changes of rank come from the method as well as from the journals.

**Metric years.** PNCI-1.0 names an edition after the year it is made; PNCI-2.0 after the last
complete year of citations. A PNCI-2.0 edition made in December 2027 is of 2026, the year of
an edition that is already published. The file name
`citation-ranking-2026.json.gz` must not be used twice: settle the numbering first.

**The yearly run starts by itself** on 1 December (posi-engine `global-index.yml`), and its result
is imported and published without a pull request. Steps 1 to 4 have to be done before, or the
run uses the versions in force then.

## 3. Making a release

1. Build the last candidate and check it with `--results`.
2. Run the restore drill (§ 6).
3. **owner:** approve the candidate.
4. Write `releases/<release>/manifest.json` with the output of
   `publish-data-snapshot.mjs --checksums-only --with-versions`. The next snapshot with these
   checksums is the release. Merge nothing else until it is live.
5. Website: set the release in `src/lib/release.ts`.

## 4. Taking something back

Nothing published is deleted. Going back means publishing the earlier content again, as
something new, and saying so.

| What is wrong | What to do | Time |
|---|---|---|
| Data in a snapshot | Revert the commit in **posi-data**; the next sync publishes a corrected snapshot. Urgent: first `HOLD` in posi-data-delivery (see its README) | 3 to 10 hours to the site by itself; under an hour when started by hand (below) |
| A Citation Ranking or PCS edition | Put back the files in `rankings/` only, with a decision (`edition_correction`, naming each path). **Leave `audits/global-index/<tag>/` as it is** | The same |
| A method in force | New decision (`method_in_force`) for the earlier version, posi-engine constant back, then the data | One or two pull requests, then the same |
| The website's code | Roll back to an earlier deployment in Cloudflare Pages (**owner**), then revert the commit | Minutes |
| A release | A new release `<release>.<n+1>` whose `supersedes` names the faulty one | |

**Two traps, both found by trying them:**

- Pointing the data layer at an earlier snapshot does not last. The sync compares it with
  posi-data and publishes the fault again on its next run, unless `HOLD` is there.
- A plain `git revert` of a ranking import does not last either. It also removes the import's
  record, so the import runs again. Hence the rule for `rankings/` above.

**Do not wait for the schedules.** GitHub runs them hours late. Start by hand, one after the
other: posi-data-delivery `sync-from-posi-data.yml`, then the website's `data-sync.yml`, then
its `publish-site-data.yml`. Look at the live page before saying that it is corrected.

The website needs a build after the data changes. Its build downloads the data layer as it is
at that moment, so an old commit of the website does not bring old data back.

## 5. What can be restored from where

| Data | Copies | Can be made again |
|---|---|---|
| posi-data, posi-engine, posi-data-delivery, website | GitHub, and every full clone | |
| Data snapshots | Release `snapshot-<id>` | Yes, from posi-data at the commit in their manifest |
| Citation Ranking archives | Release `ranking-<year>[-r<n>]` | The edition yes, from posi-data |
| Website data files | The newest only (`site-data`) | Yes, by a build; article counts of an earlier day no |
| Journal directory | The four newest weeks, and the yearly run | No |
| Per-journal shadow results | **One copy**, POSI's working storage | Yes, from the citation graph |
| Citation graph 2026-10-14 (8.3 GB) | **One copy**, POSI's working storage | **Not exactly**: OpenAlex offers only its newest full snapshot |

Checksums of what has one copy only are in
[audits/next-generation-phase-8-2027-01/](./audits/next-generation-phase-8-2027-01/README.md).
Everything else lies in one GitHub account, so losing the account would lose the service.

## 6. Drill

posi-engine's `restore-drill.yml` runs every quarter and by hand. It checks every archived file
against the checksum in git, makes snapshots again from posi-data, and plays through a faulty
publication on temporary copies. Run it by hand before every release. A failure is mended
before anything else is published.
