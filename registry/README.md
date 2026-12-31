# Journal ID registry

`journal-id-map.csv` is the permanent mapping from a stable external identity
(ISSN-L first, falling back down the chain below) to a `POSI-J-######` id.

**This file is append-only.** A `POSI-J-######` id, once assigned, is never
reassigned to a different journal and never reused after a journal is
removed. Migration/ingestion scripts must look up an incoming record's
identity here before minting a new id — never derive an id from array index
or row position in a source file (that breaks the moment the source file's
order changes).

## Columns

| Column | Meaning |
|---|---|
| `posi_id` | `POSI-J-######`, assigned once, permanent |
| `identity_type` | Which identity field resolved this journal — see priority order below |
| `identity_value` | The value of that field at assignment time |
| `first_seen` | ISO date this id was first minted |

## Identity resolution priority

When ingesting a journal record, resolve its identity in this order — the
first one that matches an existing registry row wins; if none match, mint a
new id using the highest-priority identity available on the incoming record:

1. ISSN-L
2. Canonical (print, online) ISSN pair — deduplicated; a record where print and online ISSN are identical is one ISSN, not two, and gets flagged as a normalization warning, not treated as stronger evidence
3. OpenAlex Source ID
4. A genuinely stable upstream journal-level id (e.g. a DOAJ journal id — not a DOAJ *search match*)
5. Unresolved — flagged for manual identity review, not auto-assigned

**Deliberately excluded from this list:** Crossref member id + title, normalized
title + publisher, and any other title/name-based similarity signal. A
Crossref member id identifies a *depositing organization*, not a journal, and
a title can legitimately change — neither is stable enough to mint or match a
permanent id against. These signals are still useful, but only as
`candidate_duplicate` evidence for human review — never for automatic
merging. See `posi-engine`'s migration pipeline: "a strong conflict always
overrides a weaker match," and no automatic merge is ever driven by title or
publisher similarity alone.

## `superseded-ids.csv` — permanent-id supersession

`journal-id-map.csv` is append-only and a `posi_id` is never reassigned —
but a *record* can legitimately turn out to be the wrong-ISSN, renamed, or
retired identity for a journal that also has a correct/current record
elsewhere in the registry (an ISSN correction against seed data, or a real
publisher rename/retitling where Crossref shows a clean chronological
handoff between two ISSNs of the same OpenAlex Source). Removing the old
record from the active corpus without recording *why* would leave its
`posi_id` a silent, unexplained orphan — nothing in the corpus points to
it, nothing explains where it went.

`superseded-ids.csv` (columns: `old_posi_id`, `superseded_by_posi_id`,
`reason`, `date`) is the append-only record of that: the OLD id's row in
`journal-id-map.csv` is left untouched (it is still historically accurate
that this identity value was assigned this id), and this file separately
documents that the old id has been superseded and by what. Any future
process that resolves an identity value to an `old_posi_id` present in
this file should treat the result as `superseded_by_posi_id` instead —
this is how a legacy ISSN or an old dataset referencing a retired id
still resolves to the currently-correct journal rather than a dead end.

**Not the same as a hard conflict.** Two records sharing an OpenAlex
Source id but showing NO chronological handoff in Crossref (both ISSNs
independently, continuously active) are genuinely two different journals
that happen to share an upstream OpenAlex Source record — see
`audits/migrations/elsevier-jnlactive-expansion-2026/hard-conflict-pairs-resolved.json`
for two real examples. Those keep both ids; nothing goes in
`superseded-ids.csv` for them.

## `journal-lineage.jsonl` — how journals relate over time

One event per line, append-only, against `schema/journal-lineage.schema.json`:
renames, mergers, splits, publisher transfers, cessations, resumptions, ISSN
changes and duplicate records. `superseded-ids.csv` says which id to use;
this file says what happened to the journal, when, and whether metrics of the
two sides belong together (`continuity`: `continuous`, `separate`, or `review`
while nobody has decided). It changes no id and no published metric.

The first 83 events restate the rows of `superseded-ids.csv`, with the reason
recorded there as evidence. An `effective` date is given only where that
reason states one. `review` marks one case: the retired umbrella title
Mutation Research.

## Before the first bulk migration

Per the migration plan, a **dry run** produces a Migration Audit Report
(duplicate groups, missing ISSN-L, title/publisher conflicts, unresolved
identities) *before* any `POSI-J-######` ids are minted or committed here.
This registry stays empty until that audit has been reviewed — see
`posi-engine`'s (forthcoming) migration scripts.
