# Historical scope and cartography

Research checked September 17–18, 2026.

## Original Muromachi setting: circa 1450

This is a deliberately bounded point within the Muromachi period. Kyoto was the court and Ashikaga center; the setting precedes the Ōnin War of 1467–1477 and the later unification campaigns. The Metropolitan Museum of Art's [Muromachi essay](https://www.metmuseum.org/essays/muromachi-period-1392-1573) supplies the period context. Period start dates vary by convention; 1450 avoids that ambiguity.

The game's quiet garden does not imply that medieval life was uniformly peaceful. It is an imaginative setting for a geographical exercise, not a reconstruction of social or military conditions.

## Geography source and exact processing

Primary reusable geometry: [Provinces of Japan.svg](https://commons.wikimedia.org/wiki/File:Provinces_of_Japan.svg), Ash Crow, based on 百楽兎, 2007. The chosen reuse license is [CC BY 2.5](https://creativecommons.org/licenses/by/2.5/).

The [named version](https://commons.wikimedia.org/wiki/File:Provinces_of_Japan_with_names.svg), also by Ash Crow, provides spatial label matching. All 124 shared SVG path definitions were compared with the blank source: **zero differences**. Geometry is inherited from the blank, licensed province map, not inferred from generated scenery or substituted from prefecture polygons.

Processing preserves the source polygon outlines, flattens SVG transforms, groups islands with their province, and rounds output coordinates to a small fraction of a source unit. The displayed map rotates 28 degrees clockwise to use a horizontal parchment; the compass rotates with it. Original coordinates remain separate for directional feedback. All 68 province anchors were checked to be inside their own geometry. Lake Biwa and other source water polygons are rendered in a separate layer.

The source's empty later-subdivision groups are not used. Medieval **Mutsu and Dewa remain undivided**. The visible set has 68 provinces including Iki and Tsushima. Ezo and Ryūkyū are outside this exercise, not silently classified as Japanese medieval provinces. The two Awa provinces are labeled **Awa (Bōsō)** and **Awa (Shikoku)** to distinguish them. The Bōsō parenthesis is a modern disambiguator, not part of the province's official name.

The labeled reference has spelling errors; these were corrected in the game: Chizuken → Chikuzen; Mimakasa → Mimasaka; Ibana → Inaba; Kasuza → Kazusa; Shimofusa → Shimōsa; Suwo → Suō. Abbreviated/misplaced small-province labels were not copied mechanically. Individual locator maps cross-checked Yamashiro, Yamato, Kawachi, Wakasa, and Bingo. Romanized names use macrons where appropriate; code identifiers omit diacritics.

An independent [1903 province map hosted by the University of South Florida](https://etc.usf.edu/maps/pages/10100/10193/10193.htm) was visually consulted for central and western province positions and small-province labels. It is later cartography and includes later northern divisions, so those northern boundaries were **not** copied. The [Murdoch–Yamagata historical atlas](https://maproom.org/00/05/present.php?m=0001) is linked as further comparative reading, not represented as the vector source or a 1450 survey.

## What the map does and does not assert

These traditional province shapes are a small-scale reconstruction. The source is community cartography with a traceable license, not a contemporaneous cadastral document. Coastlines and islands are generalized. Local boundary changes, enclaves, river movement, estate jurisdiction, and disputed control are not modeled. This supports classroom orientation, not historical land-title or exact military-territory analysis.

Every explicitly used land-neighbor pair has been checked against the supplied paths. `docs/map-audit.json` records 52 checked relationships and 68 interior anchors. Every pair has positive boundary-proximity evidence. This verifies that clues agree with the map; the source qualifications above still apply. Across-water and compass clues are distinguished from claims of a shared boundary.

Directional feedback uses an approximate eight-way bearing between representative interior points in the original north-up drawing. It is not a geodesic distance and does not refer to the nearest boundary. Large provinces can span more than one direction from a guess. No kilometer values are invented.

## Landmarks, dates, and visual objects

The original collection is documented in `PUZZLE-SOURCES.md`; the era variants are documented in `ERAS.md`. Historical clues cite institutional sources and are bounded by the selected setting year. Geographical journeys cite the map. Modern familiar site names can identify a continuing institution, but later buildings are not projected backward. Sacred origin stories are identified as tradition rather than verified chronology.

No castle, shrine structure, specific warrior, or clan crest is depicted as an authenticated historical reconstruction. The banners, ornamental mark, and victory seal are original game symbols. Raised triangles and shading are decorative relief, not surveyed mountains. The interface's parchment and wooden bench are aesthetic choices.

## Seasonal setting

The imaginary garden takes inspiration from Kyoto's foothills. The [Kyoto Prefecture Tourism Federation's 2026 blossom guide](https://www.kyoto-kankou.or.jp/rails/active_storage/blobs/proxy/eyJfcmFpbHMiOnsiZGF0YSI6NDgyMjYsInB1ciI6ImJsb2JfaWQifX0%3D--35cfc9d4d1651b7bb515ff8591725df76e96e7c4/Blossoms_of_Spring_Guide_Map_2026.pdf) describes many viewing windows as late March–early April. The game's fixed March 25–April 10 bloom window is illustrative, not a forecast. Weather and tree variety cause year-to-year variation.

Automatic scenery follows the player's local calendar: bloom March 25–April 10; green April 11–September 30; autumn October–November; bare branches December–March 24. Frost and snow are a possible winter scene, not a claim of continuous Kyoto snow cover. Morning is 05:00–10:59, afternoon 11:00–16:59, evening 17:00–19:59, and night 20:00–04:59 in local time. These are artistic light bands, not calculated solar positions. Daily puzzle dates separately follow Japan Standard Time.

## Four ages

The selected snapshots are late Heian 1150, Kamakura 1300, Muromachi 1450 and Edo 1700. Period boundary conventions vary; each snapshot is comfortably within its named era. The same simplified provincial outline is retained across all four. Changing borders, estates, domains and clan control are not reconstructed. Ink, paper and wooden markers evoke historical materials without claiming a replica of an original manuscript or documented map pins. See `ERAS.md` for the featured clues and sources.
