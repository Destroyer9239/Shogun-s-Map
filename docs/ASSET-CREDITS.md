# Asset sources, licenses, and dimensions

## Historical map

**Ash Crow**, based on work by **百楽兎**: [Provinces of Japan.svg](https://commons.wikimedia.org/wiki/File:Provinces_of_Japan.svg), 2007. Used under the offered [Creative Commons Attribution 2.5 Generic license](https://creativecommons.org/licenses/by/2.5/). Original retained at `assets/source/provinces.svg`.

The same author's [Provinces of Japan with names.svg](https://commons.wikimedia.org/wiki/File:Provinces_of_Japan_with_names.svg) is retained for label verification. Downloaded locator references are Yamashiro, Yamato, Kawachi, Wakasa, and Bingo from the corresponding `File:Provinces_of_Japan-NAME.svg` Commons pages. The source family offers CC BY 2.5. Attribution is retained in the game's Field notes and this file.

Changes: recolored land and water; grouped path components; removed unused regions and decorative source frame; corrected romanized labels; normalized/rounded path coordinates; rotated presentation 28 degrees; added interaction, original raised shading, decorative terrain, labels, and banners. These changes do not imply the original author endorses the game. The original 124 shared paths in the named and blank sources match exactly before transformation.

The USF and Murdoch–Yamagata references are research links, not incorporated game assets. No search-result photograph is reused in the game. No third-party font file or historical emblem is bundled. Licensed recordings are listed below.

## Generated scenery

Created for this project with the available built-in image-generation tool on September 17–18, 2026. These are original generated images, not downloaded photographs and not evidence for historical geography. The prompts are recorded in `GENERATION-PROMPTS.md`. Summer, autumn, and winter were edited from the spring image to preserve composition.

| Season | Retained source            | Source dimensions | Full WebP     | Lightweight WebP |
| ------ | -------------------------- | ----------------- | ------------- | ---------------- |
| Spring | `assets/source/spring.png` | 1672 × 941        | 304,400 bytes | 90,080 bytes     |
| Summer | `assets/source/summer.png` | 1672 × 941        | 346,862 bytes | 106,696 bytes    |
| Autumn | `assets/source/autumn.png` | 1672 × 941        | 311,206 bytes | 95,508 bytes     |
| Winter | `assets/source/winter.png` | 1672 × 941        | 352,172 bytes | 102,072 bytes    |

Full WebP versions preserve 1672 × 941. Lightweight versions are 960 × 540. **None is native 4K.** The generator was asked for 3840 × 2160 but returned lower-resolution files. No upscaling is passed off as native resolution. `assets/manifest.json` records measured dimensions and sizes.

WebP encoding uses project-local Sharp. The game initially loads only the active season. Automatic quality uses the full asset for the close camera view, including mobile, unless the browser signals data saving. Explicit Lightweight remains available. A CSS landscape fallback remains available if images fail.

## Original code-native assets

- `public/assets/seal.svg`: original abstract red game mark; not a clan crest.
- Ink terrain, parchment grain and folds, scroll rods, north mark, wooden markers, and discovery seal: original SVG/CSS artwork. Terrain patterns are decorative.
- Petals, leaves, snow, mist, light grading, opening movement, canopy sway, banner animation: real-time CSS layers. No video files or video-generation service were used.
- Music: the locally hosted licensed playlist below. Effects: original Web Audio wooden taps and discovery chime. Enabled with Listen, independently adjustable and suspended while hidden.
- Typography: system Palatino/Book Antiqua/Georgia Arial/Helvetica and system Yu Mincho/MS Mincho for Japanese labels. No font files downloaded or redistributed.

Generated output rights are subject to the image-generation service's applicable terms; no third-party stock license or purchased asset is claimed. The map's attribution requirement remains attached to the derived geometry and must be retained when redistributing it.

The era edition uses the table already photographed in each seasonal image. No additional wooden surface or furniture overlay is rendered. Marker forms and palettes are original historical-inspired designs, not authenticated period artifacts.

## Recorded playlist (added September 2026)

Files are unmodified and hosted locally. They are short performances, rotating sequentially; playback volume is reduced, without editing the files. This is an atmospheric soundtrack, not music claimed to originate in each selected era.

- `public/assets/music/sakura-koto.ogg`: “Koto performance”, Torsodog, May 24 2006, approximately 30 seconds. A performance of Sakura Sakura on 13-string koto. Source: https://commons.wikimedia.org/wiki/File:Koto_performance.ogg . License: CC BY 3.0 https://creativecommons.org/licenses/by/3.0/ .
- `public/assets/music/kojo-no-tsuki.ogg`: “Kojonotsuki”, ContributorQ, September 13 1997, approximately 42 seconds. Kōjō no Tsuki is a later Japanese song, not medieval repertoire. Source: https://commons.wikimedia.org/wiki/File:Kojonotsuki.ogg . License: CC BY-SA 4.0 https://creativecommons.org/licenses/by-sa/4.0/ . This recording remains available under that license.

Attribution and source/license links are also accessible in Scene settings → Recording credits. Original WebAudio wooden taps remain separate from music. Decorative ink hamlets and sailing vignettes are game artwork, not surveyed places/routes.

## Active soundtrack — September 23, 2026

The earlier short excerpts are no longer in the active playlist. The game now plays two longer contemporary instrumentals, in order, wrapping after the second. Both MP3 files are unmodified. Neither is represented as a surviving medieval performance.

- **Ishikari Lore**, Kevin MacLeod (incompetech.com), 2:44. Koto, flute and percussion. Source: https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100192 . Download: https://incompetech.com/music/royalty-free/mp3-royaltyfree/Ishikari%20Lore.mp3 . Local file: `public/assets/music/ishikari-lore.mp3`.
- **Finding Movement**, Kevin MacLeod (incompetech.com), 1:56. Koto and string ensemble. Source: https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100693 . Download: https://incompetech.com/music/royalty-free/mp3-royaltyfree/Finding%20Movement.mp3 . Local file: `public/assets/music/finding-movement.mp3`.

Both licensed under **Creative Commons Attribution 4.0**, https://creativecommons.org/licenses/by/4.0/ . Visible credits, authorship, source and license links are in Scene & sound → Recording credits. Music is opt-in. No additional remote requests occur during playback.

Moonlight, fireflies, ships, dock cargo, caravan and marker designs are original CSS/SVG artwork. Existing seasonal photographs are reused with local-clock color grading; these are not newly photographed night scenes. Trade port placement and animated routes are decorative.
