# Release candidates

A candidate freezes what the next release would hold, before it is one. **Nothing here is
published or in force.** Procedure and terms: [RELEASE-RUNBOOK.md](../RELEASE-RUNBOOK.md).

| Candidate | For | Made | Result |
|---|---|---|---|
| [POSI-R-2027.1-rc.1](./POSI-R-2027.1-rc.1/) | POSI-R-2027.1, December 2027 | 2027-01-01 | The collections in force are complete and can be made again. None of the 12 proposed versions is ready |

- `plan.json` is written by hand: the proposed versions, their result files with checksums, and
  what is still open for each.
- `manifest.json` is made from it by posi-engine's `scripts/release/candidate.mjs build`, and
  `check` makes it again and compares.

A candidate is not edited after its merge. When conditions have changed, there is a new one
(`-rc.2`).
