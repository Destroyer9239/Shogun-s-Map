# Asset sources, licenses, and dimensions

## Historical map

**Ash Crow**, based on work by **百楽兎**: [Provinces of Japan.svg](https://commons.wikimedia.org/wiki/File:Provinces_of_Japan.svg), 2007. Used under the offered [Creative Commons Attribution 2.5 Generic license](https://creativecommons.org/licenses/by/2.5/). Original retained at `assets/source/maps/provinces.svg`.

The same author's [Provinces of Japan with names.svg](https://commons.wikimedia.org/wiki/File:Provinces_of_Japan_with_names.svg) is retained for label verification. Downloaded locator references are Yamashiro, Yamato, Kawachi, Wakasa, and Bingo from the corresponding `File:Provinces_of_Japan-NAME.svg` Commons pages. The source family offers CC BY 2.5. Attribution is retained in the game's Field notes and this file.

Changes: recolored land and water; grouped path components; removed unused regions and decorative source frame; corrected romanized labels; normalized/rounded path coordinates; rotated presentation 28 degrees; added interaction, original raised shading, decorative terrain, labels, and banners. These changes do not imply the original author endorses the game. The original 124 shared paths in the named and blank sources match exactly before transformation.

The USF and Murdoch–Yamagata references are research links, not incorporated game assets. No search-result photograph is reused in the game. No third-party music, sound recording, font file, or historical emblem is bundled.

## Generated scenery

Created for this project with the available built-in image-generation tool on September 17–18, 2026. These are original generated images, not downloaded photographs and not evidence for historical geography. The prompts are recorded in `GENERATION-PROMPTS.md`. Summer, autumn, and winter were edited from the spring image to preserve composition.

| Season | Retained source                   | Source dimensions | Full WebP     | Lightweight WebP |
| ------ | --------------------------------- | ----------------- | ------------- | ---------------- |
| Spring | `assets/source/scenes/spring.png` | 1672 × 941        | 304,400 bytes | 90,080 bytes     |
| Summer | `assets/source/scenes/summer.png` | 1672 × 941        | 346,862 bytes | 106,696 bytes    |
| Autumn | `assets/source/scenes/autumn.png` | 1672 × 941        | 311,206 bytes | 95,508 bytes     |
| Winter | `assets/source/scenes/winter.png` | 1672 × 941        | 352,172 bytes | 102,072 bytes    |

Full WebP versions preserve 1672 × 941. Lightweight versions are 960 × 540. **None is native 4K.** The generator was asked for 3840 × 2160 but returned lower-resolution files. No upscaling is passed off as native resolution. `assets/manifest.json` records measured dimensions and sizes.

WebP encoding uses project-local Sharp. The game initially loads only the active season. Automatic quality uses a lightweight asset below 760 CSS pixels or when the browser signals data saving. A CSS landscape fallback remains available if images fail.

## Original code-native assets

- `public/assets/seal.svg`: original abstract red game mark; not a clan crest.
- Province relief, parchment grain, scroll rods, compass, banners, and discovery seal: original SVG/CSS artwork. Terrain patterns are decorative.
- Petals, leaves, snow, mist, light grading, opening movement, gentle landscape movement, banner animation: real-time CSS layers. No video files or video-generation service were used.
- Ambient wind: original Web Audio synthesis; off by default, enabled by an explicit button, suspended when the page is hidden.
- Typography: system Palatino/Book Antiqua/Georgia and Arial/Helvetica. No font files downloaded or redistributed.

Generated output rights are subject to the image-generation service's applicable terms; no third-party stock license or purchased asset is claimed. The map's attribution requirement remains attached to the derived geometry and must be retained when redistributing it.
