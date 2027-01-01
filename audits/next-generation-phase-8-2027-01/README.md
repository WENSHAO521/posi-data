# Next Generation, phase 8: release candidate, migration and restore drill (2027-01-01)

The first [release candidate](../../release-candidates/POSI-R-2027.1-rc.1/), a rehearsal of
putting a new method in force, and a rehearsal of taking a faulty publication back. All of it
ran on temporary copies. **No release was made and no published value was changed.** The
procedure that came out of it is [RELEASE-RUNBOOK.md](../../RELEASE-RUNBOOK.md).

## Result

1. **Published data can be brought back.** All 847 files of the 89 data snapshots are in their
   releases with the checksum recorded in git. 88 of the 89 snapshots, POSI-R-2026.1 among
   them, were made again from this repository and every collection is the same byte for byte.
   The first, 2026-08-13, is older than the script that makes them; its files are archived.
2. **The website can be built from restored data.** A full build against a restored copy of
   the data layer took 4 minutes and gave all 192,379 journals. The 617
   journal profiles compared are the live ones, field for field.
3. **An unfinished method could have been published by mistake.** This is mended (below).
4. **No proposed version is ready.** Of 12, none meets all conditions, and none has an
   independent review. The release of December 2027 goes out on the methods in force unless
   that changes.
5. **The citation graph has one copy and cannot be made again exactly.** OpenAlex replaces its
   free snapshot in place each quarter, next on
   [13 January 2027](https://help.openalex.org/access/sync/).

## Rehearsal: a new method by mistake

The shadow Citation Ranking 2.0 was put in place of the edition of 2026, as the yearly import
would do it.

| Step | Before | Now |
|---|---|---|
| Check on pull requests | Refused | Refused |
| Import pushed directly to the default branch | Checked only afterwards | The same; the next step stops it |
| `publish-data-snapshot.mjs` | **Published it** | Refused |
| Website build | **Accepted it**, and journal pages would have named it CITATION-RANK-1.0 | Refused; the last good site stays |
| A method marked in force | No decision needed | Needs a line in the decision register |

Two more were found on the way:

- **Metric years collide.** PNCI-2.0 names an edition after the last complete year, PNCI-1.0
  after the year it is made. A 2.0 edition made in December 2027 would take the file name of the
  published edition of 2026. Open in the candidate.
- **AJR Ratings of AJR-E-1.2 were missing from the ranking downloads** that would be made next.
  The published downloads are not affected.

## Rehearsal: taking a fault back

A wrong AJR score was published on the copies and then taken back.

| Way back | Lasts? |
|---|---|
| Point the data layer at the earlier snapshot | **No.** The next sync publishes the fault again |
| The same, with the new `HOLD` file | Yes, until `HOLD` is removed |
| Revert the commit in posi-data | Yes. The collections are the earlier ones, byte for byte |
| Revert the import of a ranking edition | **No.** The import's record goes too, so it is imported again |
| Put back the files in `rankings/` only | Yes |

**POSI-R-2026.1 was not served whole.** The data layer promises the collections of every
release, but those of POSI-R-2026.1 answered 404, because its manifest names no snapshot. They
were always in the GitHub release. Mended in posi-data-delivery.

## Files with one copy only

`SHA256SUMS` lists 98 files of the shadow runs, 10.5 GB, with the citation graph. They are
not public. What could be compared with earlier records agrees: the indicators, AJR, ranking and
benchmark lists have the checksums of their audits, and the graph has the 1,302,035,602 relations
of its own.

## Limits

- Done by the system that wrote the methods and the scripts, not by someone independent.
- GitHub's scheduled runs, Cloudflare Pages and the live data layer were not touched, so their
  part of a rollback is known from their settings and not from this drill.
- Times for a real rollback depend on GitHub's schedules, which have run 3 to 10 hours late.
- Losing the GitHub account was not rehearsed. There is no copy outside it.

## Run again

```bash
node scripts/release/restore-drill.mjs --posi-data <clone> --delivery <clone> --sample 6
node scripts/release/candidate.mjs check <posi-data> POSI-R-2027.1-rc.1 [--results <dir>]
```
