# Country of ISSN registration, checked 2026-12-31

`registration_country` was wrong for some discovered journals. Two causes:

- MARC country codes read as ISO codes. MARC `sa` is South Africa (ISO SA is Saudi Arabia), `si` Singapore (Slovenia),
  `ua` Egypt (Ukraine), `ae` Algeria (United Arab Emirates), `bg` Bangladesh (Bulgaria).
- The publisher's country stored in place of the country of registration.

Method: `registration_country` was compared with the country OpenAlex gives for the same ISSN. The 175 journals where the
two differ, and 5 that held a bare code (`MO`, `VRA`), were looked up one by one in the [ISSN Portal](https://portal.issn.org).
`checked.csv` lists all 180 with the result:

| action | journals |
| --- | --- |
| correct (the value changed) | 98 |
| already right (OpenAlex differs from the ISSN record) | 72 |
| international registration (no country; value left as it was) | 10 |

`scripts/repair-issn-countries.mjs` applies it. It also corrects `country` (the publisher's country) where it held a misread
MARC code or a retired ISO code (SU, FX, UK, YU, ZR, HV, TP).

## Empty values filled

`filled.csv` lists the journals, mostly Wiley, that had no `registration_country`. The site showed the publisher's country for
them, often the United States for a journal registered in the United Kingdom. `scripts/fill-issn-countries.mjs` fills them with
the country OpenAlex gives for the ISSN, or with the ISSN record for those looked up in a sample (`source` says which).
In that sample OpenAlex agreed with the ISSN record for about nine in ten of the journals where it differed from the
publisher's country, so some of these values may still be wrong.

Not covered: journals where POSI and OpenAlex agree on a wrong country, and journals for which OpenAlex gives no country.
