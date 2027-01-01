# Next Generation: the missing reference lists in South-East Asia (2027-01-01)

[Phase 7](../next-generation-phase-7-2027-01/README.md) found that the citation graph lacks
half of the known citations to journals of South-East Asia, because the citing articles have
no reference list in the sources. This is a trial of free sources for these lists. **No
value, rule or version was changed**, and nothing was added to the graph. Not yet
independently reviewed. No journal is named. File: `results.json`.

## Result

1. **OpenAlex has filled most of the gap itself since the snapshot of 14 October 2026.** On
   the sample of phase 7, its live records together with the OpenCitations of the graph
   hold 85% of the citations to Indonesian-language journals (42% in October) and 84% of
   those to English-language journals in South-East Asia (53%).
2. **That would meet the limit proposed in phase 7**, at least 75% as well as elsewhere:
   Western Europe reaches about 96%, so the two groups stand at 88% and 87% of it.
3. **The graph can use this once the next public snapshot is out**, due on 13 January 2027
   by OpenAlex's calendar. Until the graph is built from it and measured again, PNCI 2.0 and
   Citation Ranking 2.0 stay shadow.
4. **Collecting lists from journal websites works but is not needed first.** It would find
   about 10 points more of the missing citations, for 1.3 million articles on the sites of
   25,005 journals.

## Recall on the sample of phase 7

| Journals | Citations checked | Graph, October | OpenAlex now, with OpenCitations | Citing article has a list, October | Now |
|---|---:|---:|---:|---:|---:|
| Indonesian | 1,138 | 42% | **85%** (83 to 87) | 44% | 95% |
| English, South-East Asia | 1,352 | 53% | **84%** (78 to 89) | 56% | 95% |
| English, Western Europe | 3,389 | 90% | about 96% | | |
| English, South Asia | 873 | 81% | about 93% | | |
| French | 278 | 77% | about 90% | | |
| Spanish | 450 | 68% | about 84% | | |
| Portuguese | 312 | 70% | about 82% | | |

Ranges come from drawing journals again. "About": citations in OpenCitations are taken as
found, and only some of the others (250 of 622 in Western Europe, 200 of 285 in South Asia,
all in the last three rows) were looked up in OpenAlex, to stay within its free daily
budget. These rows have no range.

OpenAlex announced two changes that fit this: on 16 November 2026 a
[new matcher for references without a DOI](https://blog.openalex.org/444-million-new-citations-a-new-matcher-for-references-with-no-doi/),
444 million more citations, and on 25 November
[full reference lists](https://blog.openalex.org/full-reference-lists-are-now-in-openalex/).

## Sources tried

| Source | Terms | Found | Use |
|---|---|---|---|
| OpenAlex, live | CC0 | 559 of 728 missing citations (77%) | **Yes, from the next snapshot** |
| Journal websites | Lists read as facts; robots.txt kept | 453 of 728 (62%) | In reserve, for what is left |
| OpenAIRE | CC BY | 3 of 34 | No. Too few asked for an exact share |
| Crossref, live | Facts | 11 of 1,208 articles have a list now | No |
| Semantic Scholar | No storage by its API terms | | Only as the yardstick |
| CORE | Free for some uses; approval needed | Not tried | No |

The 728 are the missing citations of 800 citing articles drawn at random from the 1,231
without a list. Websites and OpenAlex together have 633 (87%).

## Are the links right?

- **Against what journals print.** The pages and PDFs of the 800 articles were read: 587 gave
  a list. For 573 of them OpenAlex has the article too. Their sites print 749 references to
  articles of 387 journals, and OpenAlex links 665 of these (89%). This does not rest on
  Semantic Scholar.
- **The other way**, OpenAlex has 723 links from these articles to the same journals. 678 are
  on the page by title or DOI. Read by eye, about half of the remaining 45 are there with
  another spelling; for the rest nothing was found. So at most about 1 link in 25 may be
  wrong. OpenAlex itself states 92% correct for all its citations.
- **Links read from websites** were 766, of which Semantic Scholar has 706 and no list to
  compare with for 20. Of the 40 others about 3 are wrong, mostly a wrong DOI printed by
  the authors.
- The rule for titles was corrected after the first 400 articles (an author must stand near
  a short title). The second 400 gave the same share, 62% of relations against 64%.

## How the websites were read

One page per article, at most one PDF, 6 seconds between requests to a site. A site whose
robots.txt refuses, answers 401 or 403, or whose certificate is not valid was left out. 634
of 800 pages could be read, 51 refused. The pages are not kept in the project.

## Limits

- Semantic Scholar and OpenAlex both read PDFs, so they may miss the same articles. Recall
  against all real citations is probably lower than stated. The 89% above is a check on
  articles whose site can be read.
- The live records are not the snapshot. What the January release holds has to be measured.
- Citations to works without a DOI are in no figure here.
- Other languages with few citations in the sample, such as Croatian, were not asked again.
- What the new citations do to ranks is unknown. Every region gains, so a rank can fall too.

## Next

1. After 13 January, build a new edition of the graph from the new snapshot, beside the
   edition of October, and run `scripts/validation/measure-recall-by-group.mjs` in
   posi-engine on it for all languages and regions.
2. If both groups reach 75% of elsewhere, run the shadow indicators, benchmark and ranking
   again and compare.
3. Only if they do not, decide on reading journal websites.

The October snapshot is replaced in place by the new one, so the October graph can then no
longer be built again and has to be kept.
