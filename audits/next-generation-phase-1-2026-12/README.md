# Next Generation, phase 1: measurements (2026-12-31)

Results of the phase 1 tools in posi-engine, run on real data. Nothing here
is a published metric, and no journal id was minted or changed.

## Citation relations (`citation-trial.json`)

Three of 1,000 shards of the OpenAlex snapshot of 2026-10-14 (3 files,
2.1 GB of 675.3 GB): 1,075,919 records read, matching the manifest;
658,899 journal works and 3,318,613 relations from works published
2021-2026, in 61 s with three processes. No work and no relation was repeated
within the trial. 20.7% of the journal works have no DOI, 1.2% of those
published since 2021; among Japanese-language works since 2021 it is 81%
(187 works).

For 60 works with references in OpenAlex, OpenCitations was asked for the
same reference lists. Adding the two would give 3,364 relations; the union
holds 1,911: 1,453 in both, 434 only in OpenAlex, 24 only in OpenCitations.
OpenCitations had no references for 10 of the 60. The 60 were chosen because
OpenAlex has references for them, so this does not measure what OpenAlex
misses.

Scaled by bytes, the whole snapshot is about 16 processor-hours and 13 GB
of compressed output. That is an estimate from three files of about 700 MB,
not a full run.

## Work matching (`work-match-summary.json`)

WORK-MATCH-0.1 on 333 works in 13 languages, DOIs hidden: 333 pairs of one
work as OpenAlex and Crossref describe it, and 311 pairs of a work and its
nearest titles in the same journal and year.

- 207 of 333 (62%) were merged without review; most of the others go to
  review for want of a page number or an author, or have no title.
- 2 of 311 were merged although their DOIs differ. Both are one article of
  Agricultural Economics Research Review registered under two DOIs
  (10.1177/0971344120210103 and 10.5958/0974-0279.2021.00003.3;
  10.1177/0971344120210109 and 10.5958/0974-0279.2021.00009.4), with the same
  title, author, volume, issue and page. They are left counted as wrong in the
  summary.

Limits: OpenAlex takes much of its metadata from Crossref, so the 62% is
optimistic for independent sources, and no pair involves a work without a
DOI. Some languages have few pairs (Korean: 6 works).

## Journal identity (`journal-identity-summary.json`)

The December corpus has 192,330 entries; 28,837 belong to a registered
journal and 163,340 have no permanent id. 153 need a decision and are listed
in `journal-identities-to-decide.jsonl`: 80 whose ISSNs are held by more than
one registered journal, 73 that share a registered journal with another entry.

6,519 keys of the September corpus are gone in December
(`corpus-successors.jsonl`): 4,272 have one successor (97 of these also under
another title), 31 have several candidates, 2,216 have none.
