# Scene generation prompts

All four images used the built-in image-generation tool. No API-key fallback or paid asset purchase was used. Paths below are the project copies; game references point only to optimized workspace assets.

## Spring — `assets/source/scenes/spring.png`

Use case: photorealistic-natural. Create a cinematic photorealistic background plate for a browser game. Landscape 3840x2160 requested. View from a seated person at a wide weathered dark wooden bench/table in a tranquil Japanese mountain garden inspired by Kyoto. The table spans the entire bottom 42% of image, broad flat unobstructed horizontal surface, no objects, NO map or paper (interactive map will be added in code). Realistic gnarled cherry trees frame left and right upper corners, pink white blossoms backlit by spring sunrise, distant layered blue-green mountains and valley, beautiful translucent morning mist, sun near upper right, warm natural golden rays across table. Center relatively open and calm. Fine realistic bark, flowers and wood grain, cinematic landscape photography, restrained natural colors, not oversaturated. No people, no buildings, no text, no logos. Strong photographic realism, not illustration or cartoon.

## Summer — `assets/source/scenes/summer.png`

Reference/edit target: the spring image.

Use case lighting-weather. Edit this background plate to SUMMER. Preserve camera framing, mountain valley composition, wooden table occupying bottom 40%, tree trunks. Replace EVERY pink or white cherry blossom with realistic lush green summer leaves, dense verdant green garden and warm summer morning light. No blossoms or petals anywhere. Photographic cinematic realism. Requested 3840x2160 landscape. No text no map no objects on table.

## Autumn — `assets/source/scenes/autumn.png`

Reference/edit target: the spring image.

Use case lighting-weather. Change this photograph to AUTUMN. Preserve identical camera and table foreground, tree trunks and mountain valley composition. Replace all cherry blossoms with realistic scarlet russet and amber autumn leaves, Japanese maple foliage mixed in garden, fall color throughout distant valley. Beautiful morning mist and warm light. No pink blossoms at all. Photographic realism, no illustration, no text or buildings or objects on table. Output requested at exactly 3840 by 2160 pixels if supported.

## Winter — `assets/source/scenes/winter.png`

Reference/edit target: the spring image.

Use case lighting-weather. Change this photograph to WINTER in Kyoto foothills. Keep camera, tree trunks, wooden table foreground, mountain-valley framing identical. Remove all flowers and leaves from the cherry trees; finely branching bare silhouettes. Light dusting of natural white snow and frost on garden rocks and distant hills, some evergreen forest, cold pale morning sun and thin winter mist. Keep table mostly clear with subtle frost edges so an interactive map can be placed in code. No cherry blossoms, no maple leaves, no people, no text or objects. Cinematic realistic landscape photography. Output 3840x2160 pixels if supported.

The output was inspected and measured: each source is 1672 × 941. Optimization creates WebP assets, retaining full source dimensions and creating 960 × 540 variants. The prompt's requested dimensions do not describe the delivered dimensions.
