# Issue #77 website_url review (2026-12-21)

Recomputed locally from the DOAJ journal CSV homepage vs posi-data discovered records (sameUrl rule from posi-engine apply-site-records.mjs), because the original run artifact was unavailable. Total proposals: 421 (issue originally reported 382 on 2026-12-16; DOAJ/data have since changed).

- https-upgrade (applied): 95
- canonical-migration (applied): 79
- path-case (manual): 149
- downgrade (manual): 4
- suspicious (manual): 94

Applied records keep DOAJ provenance and updated_at. Manual items are in manual-review.csv; applied items in applied.csv.

Note: `journals/discovered/initial-journal-migration-2026.jsonl` (23 MB, 92 of the applied records) exceeds the 16 MiB connector push limit and could not be pushed in this PR. Its exact diff is in `initial-journal-migration.patch` in this directory; apply with `git apply` and push to complete the 174. The other 82 applied records are in this PR.
