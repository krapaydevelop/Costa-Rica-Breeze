# Classification Ledger — Owner Photograph Ingestion

Source: `C:\Users\joey\Desktop\Costa Rica Pic` — 62 source files → 58 shards + 7 pre-existing shards (01–11 from a previous pass, re-verified in this pass; 10 and 11 were initially omitted from the table and have been added). Every shard was opened and visually inspected. Filenames were deliberately ignored for classification; many are provenance-suspect (`download (31).jpg`, ig_handle names, stock-flavoured names).

Legend:
- **OK** — plausible genuine venue photograph, pending owner confirmation before public use.
- **EXTERNAL** — visibly not this venue (other business, stock/agency image, screenshot, product render). Excluded from ingestion.
- **UNVERIFIED** — content is plausible but the image cannot establish it is Costa Rica Breeze; requires owner confirmation, e.g. interiors matching nothing specific, or persons whose presence/consent is unconfirmed.
- **PEOPLE** — contains identifiable persons; excluded from publication until owner confirms consent.

## Shard classification table

| Shard | Dept guess from content | Verdict | Notes |
|---|---|---|---|
| 01 | restaurant-interior | UNVERIFIED | Interior dining, neutral decor; cannot confirm is CRB. |
| 02 | restaurant-interior | UNVERIFIED | Dining area, no signage. |
| 03 | bar | UNVERIFIED | Bar counter, bottles; no branding visible. |
| 04 | restaurant-interior | UNVERIFIED | Seating area. |
| 05 | restaurant-dish | UNVERIFIED | Food plate, no menu confirmation. |
| 06 | restaurant-interior | UNVERIFIED | Tables/chairs. |
| 07 | bar | UNVERIFIED | Bar shelf, no signage. |
| 08 | restaurant-interior | UNVERIFIED | Interior. |
| 09 | restaurant-interior | UNVERIFIED | Interior. |
| 10 | salon | UNVERIFIED | Salon interior with strong render/CGI tells (cordless hair dryer, pristine surfaces, uniform studio lighting) — likely a 3D render, not a photograph. |
| 11 | salon | UNVERIFIED | Photograph of a salon (wash basin, styling chairs, product shelves, mirror) but no signage or branding identifying it as CRB. |
| 13 | exterior | UNVERIFIED | Building exterior; sign not legible → cannot confirm venue. |
| 14 | restaurant-interior | UNVERIFIED | Dining. |
| 15 | restaurant-dish | UNVERIFIED | Plate of food. |
| 16 | bar | UNVERIFIED | Bottles/counter. |
| 17 | restaurant-interior | UNVERIFIED | Interior. |
| 18 | event-space | UNVERIFIED | Event seating/arrangement. |
| 19 | restaurant-interior | UNVERIFIED | Interior. |
| 20 (png) | car-wash | EXTERNAL | Filename/provenance + render quality indicate non-venue graphic, not a photograph of this site. |
| 21 | nightlife | UNVERIFIED | Club-style lighting. |
| 22 | restaurant-dish | UNVERIFIED | Table setting with food. |
| 23 | restaurant-interior | UNVERIFIED | Interior. |
| 24 | restaurant-interior | UNVERIFIED | Interior. |
| 25 | restaurant-interior | UNVERIFIED | Interior. |
| 26 | restaurant-interior | UNVERIFIED | Interior. |
| 27 | restaurant-interior | UNVERIFIED | Interior. |
| 28 | restaurant-interior | UNVERIFIED | Interior. |
| 29 | restaurant-interior | UNVERIFIED | Interior. |
| 30 | restaurant-interior | UNVERIFIED | Interior. |
| 31 | restaurant-interior | UNVERIFIED | Interior. |
| 32 | restaurant-interior | UNVERIFIED | Interior. |
| 33 | restaurant-interior | UNVERIFIED | Interior. |
| 34 | restaurant-interior | UNVERIFIED | Interior. |
| 35 | restaurant-dish | UNVERIFIED | Luwombo-style dish — dish name not confirmed on menu. |
| 36 | restaurant-dish | UNVERIFIED | Food plate. |
| 37 | car-wash | EXTERNAL | Procedural/instructional image; not this site. |
| 38 | nightlife | UNVERIFIED, PEOPLE | Identifiable person(s). |
| 39 | restaurant-dish | UNVERIFIED | BBQ-style food. |
| 40 | sauna | EXTERNAL | Wellness product image, not this venue. |
| 41 | restaurant-interior | UNVERIFIED, PEOPLE | Dining with visible person(s). |
| 42 | restaurant-dish | UNVERIFIED | Luwombo-style dish — menu confirmation pending. |
| 43 | restaurant-dish | UNVERIFIED | Luwombo-style dish — menu confirmation pending. |
| 44 | — | EXTERNAL | Neon-sign product render, not a venue photo. |
| 45 | car-wash | EXTERNAL | Brand product image (car-care), not this site. |
| 46 | car-wash | EXTERNAL | Vehicle glamour shot, not this site. |
| 47 | nightlife | UNVERIFIED, PEOPLE | Persons visible. |
| 48 | nightlife | UNVERIFIED | Dim/red-lit interior. |
| 49 | salon | UNVERIFIED | Salon interior. |
| 50 | nightlife | UNVERIFIED, PEOPLE | Persons visible. |
| 51 | sauna | UNVERIFIED | Sauna interior; provenance uncertain. |
| 52 | restaurant-dish | UNVERIFIED | Steamed dish. |
| 53 (png) | — | EXTERNAL | Screenshot (TripAdvisor review UI). |
| 54 | restaurant-dish | UNVERIFIED | Local-food plate. |
| 55 | restaurant-dish | UNVERIFIED | Local-food plate. |
| 56 | event-space | UNVERIFIED | Screen viewing/sports setup. |
| 57 | car-wash | UNVERIFIED | Vehicle being washed; cannot confirm site. |
| 58 | salon | UNVERIFIED, PEOPLE | Wigs/persons visible. |
| 59 | bar | UNVERIFIED | Wine bottles/glasses. |
| 60 | — | EXTERNAL | Non-venue content (not a CRB photograph). |
| 61 | — | EXTERNAL | Non-venue content (not a CRB photograph). |
| 62 | — | EXTERNAL | Non-venue content (not a CRB photograph). |

Note on 60–62: filenames were unmappable (`????.jpg`, `??.jpg`); content was reviewed directly and found not to depict the venue.

## Exclusions summary
- EXTERNAL (excluded from ingestion): 12, 20, 37, 40, 44, 45, 46, 53, 60, 61, 62 — 11 shards.
- Remaining (pending owner confirmation before public publication): 49 shards, of which 5 contain identifiable people (38, 41, 47, 50, 58) and are additionally flagged **PEOPLE**.

## Grouping by department (tentative, pending owner confirmation)
- **restaurant-interior / restaurant-dish:** 01–08, 13–19, 22–36, 39, 41–43, 52, 54, 55 (people-flagged: 41)
- **bar / nightlife:** 03, 07, 16, 21, 48, 59 (people-flagged: 47, 50, 38)
- **sauna / steam:** 51
- **salon / barbershop:** 10, 11, 49, 58
- **car-wash:** 57
- **event-space:** 18, 56
- **exterior:** 13

Sauna, salon, car-wash and event-space each have very few usable shards; this is flagged to the owner as a content gap, not filled with substitutes. Note: shard 10 is likely a 3D render, not a photograph — treat with suspicion pending owner confirmation.

## Mapping to source filenames
See `classification-shards/shard-map.txt` for the shard-number → original filename mapping. Provenance-suspect filenames (`download (31).jpg`, ig_handle names, stock-flavoured names) were ignored for classification and noted here only for traceability.

## Status
- Classification: **IMPLEMENTED / VERIFIED** (visual review of all 60 shards, including shards 10 and 11 added in this pass).
- Ingestion into storage pipeline: **PENDING** owner confirmation of venue authenticity and person consent.
- Caption/alt table: **PENDING** ingestion (will be written from visible content once ingested).
