# Prompts pour les images d'Odin

Fichier généré par `pnpm sprites --prompts` à partir de `art/catalog.json`.

**Chaque prompt est complet** : copiez-le tel quel, rien d'autre à coller avant.

- Enregistrez chaque image dans `art/inbox/` sous le **nom indiqué**, puis lancez `pnpm sprites`.
- **Planches** (petits décors, sols) : un seul prompt donne 4 variantes en grille 2 × 2 sur fond blanc ; `pnpm sprites` découpe la planche et détoure chaque variante tout seul.
- **Bâtiments** : faites les 4 faces **dans la même conversation**, à la suite (face principale d'abord), pour que l'IA garde le même bâtiment.
- **Hiver** : facultatif, à la fin du fichier. Sans image d'hiver, le jeu garde l'image d'été.

## Été (images principales)

### Sols

**Sol d'herbe (tuile) — planche de 4 variantes** → `terrain__grass.sheet.png`

```text
Hand-painted isometric game art for a Viking city-building game: a sprite sheet of FOUR different variations of a perfectly flat diamond ground tile (no height, no objects): a single flat isometric ground tile of short northern meadow grass with a few tiny wildflowers, seamless edges.
Layout: a 2×2 grid. The image is split into four equal quarters; put exactly one variation in each quarter, centred in it, entirely inside it, with wide empty margins so that nothing crosses into another quarter. The four variations must differ (shape, details) but share the same size, style, angle and lighting.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. In each quarter, the footprint diamond is about 90% of the quarter's width.
Background: one uniform flat pure white (#FFFFFF) everywhere around and between the four variations; no ground, no scenery, no grid lines, no borders.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sable du rivage (tuile)** → `terrain__sand.png`

```text
Hand-painted isometric game art for a Viking city-building game: one ground tile showing a single flat isometric ground tile of pale shore sand and pebbles, seamless edges.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The tile is perfectly flat (no height, no objects) and its diamond fills the full width of the image: left and right corners touch the image edges.
Background: fully transparent outside the diamond (PNG with alpha).
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Eau du fjord (tuile) — planche de 4 variantes** → `terrain__water.sheet.png`

```text
Hand-painted isometric game art for a Viking city-building game: a sprite sheet of FOUR different variations of a perfectly flat diamond ground tile (no height, no objects): a single flat isometric tile of deep blue-green fjord water with subtle ripples, seamless edges.
Layout: a 2×2 grid. The image is split into four equal quarters; put exactly one variation in each quarter, centred in it, entirely inside it, with wide empty margins so that nothing crosses into another quarter. The four variations must differ (shape, details) but share the same size, style, angle and lighting.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. In each quarter, the footprint diamond is about 90% of the quarter's width.
Background: one uniform flat pure white (#FFFFFF) everywhere around and between the four variations; no ground, no scenery, no grid lines, no borders.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sol de forêt sous les arbres (tuile)** → `terrain__forest.png`

```text
Hand-painted isometric game art for a Viking city-building game: one ground tile showing a single flat isometric ground tile of dark forest floor with moss and pine needles, seamless edges.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The tile is perfectly flat (no height, no objects) and its diamond fills the full width of the image: left and right corners touch the image edges.
Background: fully transparent outside the diamond (PNG with alpha).
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sol rocheux (tuile)** → `terrain__rock.png`

```text
Hand-painted isometric game art for a Viking city-building game: one ground tile showing a single flat isometric ground tile of grey rocky ground with lichen, seamless edges.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The tile is perfectly flat (no height, no objects) and its diamond fills the full width of the image: left and right corners touch the image edges.
Background: fully transparent outside the diamond (PNG with alpha).
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pré fertile (tuile) — planche de 4 variantes** → `terrain__meadow.sheet.png`

```text
Hand-painted isometric game art for a Viking city-building game: a sprite sheet of FOUR different variations of a perfectly flat diamond ground tile (no height, no objects): a single flat isometric ground tile of lush fertile green meadow with clover and many small wildflowers, seamless edges.
Layout: a 2×2 grid. The image is split into four equal quarters; put exactly one variation in each quarter, centred in it, entirely inside it, with wide empty margins so that nothing crosses into another quarter. The four variations must differ (shape, details) but share the same size, style, angle and lighting.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. In each quarter, the footprint diamond is about 90% of the quarter's width.
Background: one uniform flat pure white (#FFFFFF) everywhere around and between the four variations; no ground, no scenery, no grid lines, no borders.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

### Décor

**Sapin (une ou deux par tuile) — planche de 4 variantes** → `decor__tree.sheet.png`

```text
Hand-painted isometric game art for a Viking city-building game: a sprite sheet of FOUR different variations of one or two tall Nordic spruce trees standing on a small patch of forest floor, standing on a one-tile diamond footprint.
Layout: a 2×2 grid. The image is split into four equal quarters; put exactly one variation in each quarter, centred in it, entirely inside it, with wide empty margins so that nothing crosses into another quarter. The four variations must differ (shape, details) but share the same size, style, angle and lighting.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. In each quarter, the footprint diamond is about 90% of the quarter's width.
Background: one uniform flat pure white (#FFFFFF) everywhere around and between the four variations; no ground, no scenery, no grid lines, no borders.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Souche d'arbre abattu — planche de 4 variantes** → `decor__stump.sheet.png`

```text
Hand-painted isometric game art for a Viking city-building game: a sprite sheet of FOUR different variations of a freshly cut tree stump with wood chips and a small sapling regrowing, standing on a one-tile diamond footprint.
Layout: a 2×2 grid. The image is split into four equal quarters; put exactly one variation in each quarter, centred in it, entirely inside it, with wide empty margins so that nothing crosses into another quarter. The four variations must differ (shape, details) but share the same size, style, angle and lighting.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. In each quarter, the footprint diamond is about 90% of the quarter's width.
Background: one uniform flat pure white (#FFFFFF) everywhere around and between the four variations; no ground, no scenery, no grid lines, no borders.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Gros rocher — planche de 4 variantes** → `decor__rock.sheet.png`

```text
Hand-painted isometric game art for a Viking city-building game: a sprite sheet of FOUR different variations of a large grey granite boulder with moss and lichen, minable, standing on a one-tile diamond footprint.
Layout: a 2×2 grid. The image is split into four equal quarters; put exactly one variation in each quarter, centred in it, entirely inside it, with wide empty margins so that nothing crosses into another quarter. The four variations must differ (shape, details) but share the same size, style, angle and lighting.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. In each quarter, the footprint diamond is about 90% of the quarter's width.
Background: one uniform flat pure white (#FFFFFF) everywhere around and between the four variations; no ground, no scenery, no grid lines, no borders.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Montagne (pic) — planche de 4 variantes** → `decor__mountain.sheet.png`

```text
Hand-painted isometric game art for a Viking city-building game: a sprite sheet of FOUR different variations of a steep rocky Nordic mountain peak with grey granite cliffs, scree at its foot and a snow cap, standing on one tile, standing on a one-tile diamond footprint.
Layout: a 2×2 grid. The image is split into four equal quarters; put exactly one variation in each quarter, centred in it, entirely inside it, with wide empty margins so that nothing crosses into another quarter. The four variations must differ (shape, details) but share the same size, style, angle and lighting.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. In each quarter, the footprint diamond is about 90% of the quarter's width.
Background: one uniform flat pure white (#FFFFFF) everywhere around and between the four variations; no ground, no scenery, no grid lines, no borders.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Volcan** → `decor__volcano.png`

```text
Hand-painted isometric game art for a Viking city-building game: an Icelandic volcano: a dark basalt cone with a glowing orange crater, lava streaks and a column of grey smoke.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Bosquet de bouleaux — planche de 4 variantes** → `decor__birch.sheet.png`

```text
Hand-painted isometric game art for a Viking city-building game: a sprite sheet of FOUR different variations of a small grove of two Nordic birch trees with white spotted trunks and light green leaves, standing on a one-tile diamond footprint.
Layout: a 2×2 grid. The image is split into four equal quarters; put exactly one variation in each quarter, centred in it, entirely inside it, with wide empty margins so that nothing crosses into another quarter. The four variations must differ (shape, details) but share the same size, style, angle and lighting.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. In each quarter, the footprint diamond is about 90% of the quarter's width.
Background: one uniform flat pure white (#FFFFFF) everywhere around and between the four variations; no ground, no scenery, no grid lines, no borders.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

### Maisons

**Parcelle vide en attente de colons — Face principale** → `house__empty.png`

```text
Hand-painted isometric game art for a Viking city-building game: an empty 2x2 building plot marked with wooden stakes and a rope, a small pile of logs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Parcelle vide en attente de colons — Face est** → `house__empty@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: an empty 2x2 building plot marked with wooden stakes and a rope, a small pile of logs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Parcelle vide en attente de colons — Face nord** → `house__empty@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: an empty 2x2 building plot marked with wooden stakes and a rope, a small pile of logs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Parcelle vide en attente de colons — Face ouest** → `house__empty@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: an empty 2x2 building plot marked with wooden stakes and a rope, a small pile of logs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hutte (niveau 1) — Face principale** → `house__level-0.png`

```text
Hand-painted isometric game art for a Viking city-building game: a tiny poor Viking peasant hut with a sagging thatched roof and wattle walls.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hutte (niveau 1) — Face est** → `house__level-0@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a tiny poor Viking peasant hut with a sagging thatched roof and wattle walls.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hutte (niveau 1) — Face nord** → `house__level-0@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a tiny poor Viking peasant hut with a sagging thatched roof and wattle walls.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hutte (niveau 1) — Face ouest** → `house__level-0@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a tiny poor Viking peasant hut with a sagging thatched roof and wattle walls.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chaumière (niveau 2) — Face principale** → `house__level-1.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Viking cottage with timber walls and a neat thatched roof, a water bucket by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chaumière (niveau 2) — Face est** → `house__level-1@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Viking cottage with timber walls and a neat thatched roof, a water bucket by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chaumière (niveau 2) — Face nord** → `house__level-1@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Viking cottage with timber walls and a neat thatched roof, a water bucket by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chaumière (niveau 2) — Face ouest** → `house__level-1@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Viking cottage with timber walls and a neat thatched roof, a water bucket by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison longue (niveau 3) — Face principale** → `house__level-2.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking longhouse with dark timber walls and a green turf roof.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison longue (niveau 3) — Face est** → `house__level-2@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking longhouse with dark timber walls and a green turf roof.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison longue (niveau 3) — Face nord** → `house__level-2@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking longhouse with dark timber walls and a green turf roof.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison longue (niveau 3) — Face ouest** → `house__level-2@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking longhouse with dark timber walls and a green turf roof.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison de rondins (niveau 4) — Face principale** → `house__level-3.png`

```text
Hand-painted isometric game art for a Viking city-building game: a sturdy Viking log house with a turf roof and a stone chimney, firewood stacked outside.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison de rondins (niveau 4) — Face est** → `house__level-3@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a sturdy Viking log house with a turf roof and a stone chimney, firewood stacked outside.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison de rondins (niveau 4) — Face nord** → `house__level-3@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a sturdy Viking log house with a turf roof and a stone chimney, firewood stacked outside.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison de rondins (niveau 4) — Face ouest** → `house__level-3@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a sturdy Viking log house with a turf roof and a stone chimney, firewood stacked outside.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle (niveau 5) — Face principale** → `house__level-4.png`

```text
Hand-painted isometric game art for a Viking city-building game: a large Viking family hall with carved door posts, turf roof and a small side shed.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle (niveau 5) — Face est** → `house__level-4@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a large Viking family hall with carved door posts, turf roof and a small side shed.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle (niveau 5) — Face nord** → `house__level-4@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a large Viking family hall with carved door posts, turf roof and a small side shed.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle (niveau 5) — Face ouest** → `house__level-4@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a large Viking family hall with carved door posts, turf roof and a small side shed.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Grande halle (niveau 6) — Face principale** → `house__level-5.png`

```text
Hand-painted isometric game art for a Viking city-building game: a rich Viking great hall with carved dragon gables, gilded ornaments and a shingle roof.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Grande halle (niveau 6) — Face est** → `house__level-5@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a rich Viking great hall with carved dragon gables, gilded ornaments and a shingle roof.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Grande halle (niveau 6) — Face nord** → `house__level-5@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a rich Viking great hall with carved dragon gables, gilded ornaments and a shingle roof.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Grande halle (niveau 6) — Face ouest** → `house__level-5@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a rich Viking great hall with carved dragon gables, gilded ornaments and a shingle roof.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Demeure de jarl (niveau 7) — Face principale** → `house__level-6.png`

```text
Hand-painted isometric game art for a Viking city-building game: a lavish jarl's manor: big carved hall with red-painted shingle roof, small palisade and a golden banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Demeure de jarl (niveau 7) — Face est** → `house__level-6@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a lavish jarl's manor: big carved hall with red-painted shingle roof, small palisade and a golden banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Demeure de jarl (niveau 7) — Face nord** → `house__level-6@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a lavish jarl's manor: big carved hall with red-painted shingle roof, small palisade and a golden banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Demeure de jarl (niveau 7) — Face ouest** → `house__level-6@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a lavish jarl's manor: big carved hall with red-painted shingle roof, small palisade and a golden banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Domaine de notable (niveau 1) — Face principale** → `house__level-7.png`

```text
Hand-painted isometric game art for a Viking city-building game: a prosperous Norse noble farmstead on a 3x3 plot: a long turf-roofed hall, a small thatched barn and a low wooden fence around a green yard.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Domaine de notable (niveau 1) — Face est** → `house__level-7@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a prosperous Norse noble farmstead on a 3x3 plot: a long turf-roofed hall, a small thatched barn and a low wooden fence around a green yard.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Domaine de notable (niveau 1) — Face nord** → `house__level-7@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a prosperous Norse noble farmstead on a 3x3 plot: a long turf-roofed hall, a small thatched barn and a low wooden fence around a green yard.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Domaine de notable (niveau 1) — Face ouest** → `house__level-7@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a prosperous Norse noble farmstead on a 3x3 plot: a long turf-roofed hall, a small thatched barn and a low wooden fence around a green yard.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Grand domaine (niveau 2) — Face principale** → `house__level-8.png`

```text
Hand-painted isometric game art for a Viking city-building game: a rich Norse estate on a 3x3 plot: tall carved hall with red shingle roof and golden dragon finials, a side house, fenced green yard.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Grand domaine (niveau 2) — Face est** → `house__level-8@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a rich Norse estate on a 3x3 plot: tall carved hall with red shingle roof and golden dragon finials, a side house, fenced green yard.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Grand domaine (niveau 2) — Face nord** → `house__level-8@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a rich Norse estate on a 3x3 plot: tall carved hall with red shingle roof and golden dragon finials, a side house, fenced green yard.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Grand domaine (niveau 2) — Face ouest** → `house__level-8@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a rich Norse estate on a 3x3 plot: tall carved hall with red shingle roof and golden dragon finials, a side house, fenced green yard.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hof de jarl (niveau 3) — Face principale** → `house__level-9.png`

```text
Hand-painted isometric game art for a Viking city-building game: a magnificent Norse jarl's hof on a 3x3 plot: grand carved hall with red shingle roof, golden dragon heads on both gables, a side hall, palisade and a tall golden banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hof de jarl (niveau 3) — Face est** → `house__level-9@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a magnificent Norse jarl's hof on a 3x3 plot: grand carved hall with red shingle roof, golden dragon heads on both gables, a side hall, palisade and a tall golden banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hof de jarl (niveau 3) — Face nord** → `house__level-9@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a magnificent Norse jarl's hof on a 3x3 plot: grand carved hall with red shingle roof, golden dragon heads on both gables, a side hall, palisade and a tall golden banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hof de jarl (niveau 3) — Face ouest** → `house__level-9@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a magnificent Norse jarl's hof on a 3x3 plot: grand carved hall with red shingle roof, golden dragon heads on both gables, a side hall, palisade and a tall golden banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

### Bâtiments

**Avenue — Face principale** → `building__avenue.png`

```text
Hand-painted isometric game art for a Viking city-building game: one tile of a Norse paved avenue: flat grey flagstones with two small birch trees at opposite corners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Avenue — Face est** → `building__avenue@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: one tile of a Norse paved avenue: flat grey flagstones with two small birch trees at opposite corners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Avenue — Face nord** → `building__avenue@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: one tile of a Norse paved avenue: flat grey flagstones with two small birch trees at opposite corners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Avenue — Face ouest** → `building__avenue@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: one tile of a Norse paved avenue: flat grey flagstones with two small birch trees at opposite corners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pont — Face principale** → `building__bridge.png`

```text
Hand-painted isometric game art for a Viking city-building game: one tile of a Norse wooden bridge deck over water: thick planks on wooden piles, low log railings on two sides, water visible beneath.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pont — Face est** → `building__bridge@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: one tile of a Norse wooden bridge deck over water: thick planks on wooden piles, low log railings on two sides, water visible beneath.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pont — Face nord** → `building__bridge@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: one tile of a Norse wooden bridge deck over water: thick planks on wooden piles, low log railings on two sides, water visible beneath.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pont — Face ouest** → `building__bridge@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: one tile of a Norse wooden bridge deck over water: thick planks on wooden piles, low log railings on two sides, water visible beneath.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Domaine de notable vide (parcelle) — Face principale** → `building__manor.png`

```text
Hand-painted isometric game art for a Viking city-building game: an empty fenced 3x3 noble plot with a cleared green yard, a few stacked timbers and a wooden gate, ready for building.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Domaine de notable vide (parcelle) — Face est** → `building__manor@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: an empty fenced 3x3 noble plot with a cleared green yard, a few stacked timbers and a wooden gate, ready for building.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Domaine de notable vide (parcelle) — Face nord** → `building__manor@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: an empty fenced 3x3 noble plot with a cleared green yard, a few stacked timbers and a wooden gate, ready for building.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Domaine de notable vide (parcelle) — Face ouest** → `building__manor@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: an empty fenced 3x3 noble plot with a cleared green yard, a few stacked timbers and a wooden gate, ready for building.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chemin de terre (tuile)** → `building__road.png`

```text
Hand-painted isometric game art for a Viking city-building game: one ground tile showing a single flat isometric tile of packed dirt road with cart ruts, seamless edges on all four sides.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The tile is perfectly flat (no height, no objects) and its diamond fills the full width of the image: left and right corners touch the image edges.
Background: fully transparent outside the diamond (PNG with alpha).
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Ferme d'orge (3×3) — Face principale** → `building__barley_farm.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking barley farm: small farmhouse in one corner and furrowed barley fields covering the rest of the plot.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Ferme d'orge (3×3) — Face est** → `building__barley_farm@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking barley farm: small farmhouse in one corner and furrowed barley fields covering the rest of the plot.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Ferme d'orge (3×3) — Face nord** → `building__barley_farm@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking barley farm: small farmhouse in one corner and furrowed barley fields covering the rest of the plot.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Ferme d'orge (3×3) — Face ouest** → `building__barley_farm@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking barley farm: small farmhouse in one corner and furrowed barley fields covering the rest of the plot.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Cabane de pêcheur (2×2, au bord de l'eau) — Face principale** → `building__fishing_hut.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking fishing hut on the shore with drying racks of cod, nets and a small rowing boat.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Cabane de pêcheur (2×2, au bord de l'eau) — Face est** → `building__fishing_hut@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking fishing hut on the shore with drying racks of cod, nets and a small rowing boat.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Cabane de pêcheur (2×2, au bord de l'eau) — Face nord** → `building__fishing_hut@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking fishing hut on the shore with drying racks of cod, nets and a small rowing boat.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Cabane de pêcheur (2×2, au bord de l'eau) — Face ouest** → `building__fishing_hut@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking fishing hut on the shore with drying racks of cod, nets and a small rowing boat.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pavillon de chasse (2×2) — Face principale** → `building__hunting_lodge.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking hunting lodge with antlers over the door and furs drying on a frame.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pavillon de chasse (2×2) — Face est** → `building__hunting_lodge@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking hunting lodge with antlers over the door and furs drying on a frame.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pavillon de chasse (2×2) — Face nord** → `building__hunting_lodge@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking hunting lodge with antlers over the door and furs drying on a frame.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pavillon de chasse (2×2) — Face ouest** → `building__hunting_lodge@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking hunting lodge with antlers over the door and furs drying on a frame.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chèvrerie — Face principale** → `building__goat_farm.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse goat farm: a turf-roofed shed, a wattle fence enclosure with white and brown goats.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chèvrerie — Face est** → `building__goat_farm@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse goat farm: a turf-roofed shed, a wattle fence enclosure with white and brown goats.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chèvrerie — Face nord** → `building__goat_farm@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse goat farm: a turf-roofed shed, a wattle fence enclosure with white and brown goats.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chèvrerie — Face ouest** → `building__goat_farm@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse goat farm: a turf-roofed shed, a wattle fence enclosure with white and brown goats.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Verger d'Idunn — Face principale** → `building__apple_orchard.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse apple orchard of four apple trees heavy with red apples, on lush grass, a wicker basket of apples.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Verger d'Idunn — Face est** → `building__apple_orchard@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse apple orchard of four apple trees heavy with red apples, on lush grass, a wicker basket of apples.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Verger d'Idunn — Face nord** → `building__apple_orchard@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse apple orchard of four apple trees heavy with red apples, on lush grass, a wicker basket of apples.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Verger d'Idunn — Face ouest** → `building__apple_orchard@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse apple orchard of four apple trees heavy with red apples, on lush grass, a wicker basket of apples.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Bûcheron (2×2) — Face principale** → `building__woodcutter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking woodcutter's camp: small hut, chopping block with an axe, stacked logs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Bûcheron (2×2) — Face est** → `building__woodcutter@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking woodcutter's camp: small hut, chopping block with an axe, stacked logs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Bûcheron (2×2) — Face nord** → `building__woodcutter@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking woodcutter's camp: small hut, chopping block with an axe, stacked logs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Bûcheron (2×2) — Face ouest** → `building__woodcutter@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking woodcutter's camp: small hut, chopping block with an axe, stacked logs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Carrière (2×2) — Face principale** → `building__quarry.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small stone quarry: cut grey stone blocks, wooden crane and tools.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Carrière (2×2) — Face est** → `building__quarry@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small stone quarry: cut grey stone blocks, wooden crane and tools.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Carrière (2×2) — Face nord** → `building__quarry@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small stone quarry: cut grey stone blocks, wooden crane and tools.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Carrière (2×2) — Face ouest** → `building__quarry@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small stone quarry: cut grey stone blocks, wooden crane and tools.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Mine de fer (2×2) — Face principale** → `building__iron_mine.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking iron mine entrance in a rocky mound with timber supports, a cart of reddish ore and a small smelting furnace.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Mine de fer (2×2) — Face est** → `building__iron_mine@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking iron mine entrance in a rocky mound with timber supports, a cart of reddish ore and a small smelting furnace.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Mine de fer (2×2) — Face nord** → `building__iron_mine@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking iron mine entrance in a rocky mound with timber supports, a cart of reddish ore and a small smelting furnace.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Mine de fer (2×2) — Face ouest** → `building__iron_mine@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking iron mine entrance in a rocky mound with timber supports, a cart of reddish ore and a small smelting furnace.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Grenier (3×3) — Face principale** → `building__granary.png`

```text
Hand-painted isometric game art for a Viking city-building game: a large raised Viking granary on wooden stilts with sacks and barrels of grain in the yard.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Grenier (3×3) — Face est** → `building__granary@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a large raised Viking granary on wooden stilts with sacks and barrels of grain in the yard.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Grenier (3×3) — Face nord** → `building__granary@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a large raised Viking granary on wooden stilts with sacks and barrels of grain in the yard.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Grenier (3×3) — Face ouest** → `building__granary@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a large raised Viking granary on wooden stilts with sacks and barrels of grain in the yard.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Entrepôt (2×2) — Face principale** → `building__storehouse.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking storehouse with an open yard holding piles of logs, stone blocks and iron bars.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Entrepôt (2×2) — Face est** → `building__storehouse@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking storehouse with an open yard holding piles of logs, stone blocks and iron bars.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Entrepôt (2×2) — Face nord** → `building__storehouse@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking storehouse with an open yard holding piles of logs, stone blocks and iron bars.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Entrepôt (2×2) — Face ouest** → `building__storehouse@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking storehouse with an open yard holding piles of logs, stone blocks and iron bars.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Comptoir (2×2, au bord de l'eau) — Face principale** → `building__trading_post.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking trading post on the shore with a wooden pier, crates and a moored knarr merchant ship.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Comptoir (2×2, au bord de l'eau) — Face est** → `building__trading_post@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking trading post on the shore with a wooden pier, crates and a moored knarr merchant ship.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Comptoir (2×2, au bord de l'eau) — Face nord** → `building__trading_post@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking trading post on the shore with a wooden pier, crates and a moored knarr merchant ship.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Comptoir (2×2, au bord de l'eau) — Face ouest** → `building__trading_post@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking trading post on the shore with a wooden pier, crates and a moored knarr merchant ship.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Marché (2×2) — Face principale** → `building__market.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking market place with colourful cloth-covered stalls and baskets of food.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Marché (2×2) — Face est** → `building__market@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking market place with colourful cloth-covered stalls and baskets of food.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Marché (2×2) — Face nord** → `building__market@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking market place with colourful cloth-covered stalls and baskets of food.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Marché (2×2) — Face ouest** → `building__market@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking market place with colourful cloth-covered stalls and baskets of food.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Torg (grande place du marché) — Face principale** → `building__torg.png`

```text
Hand-painted isometric game art for a Viking city-building game: a large Norse market square: a paved yard surrounded by wooden stalls with red, blue, yellow and green awnings, goods on tables, a tall standing stone in the centre.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Torg (grande place du marché) — Face est** → `building__torg@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a large Norse market square: a paved yard surrounded by wooden stalls with red, blue, yellow and green awnings, goods on tables, a tall standing stone in the centre.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Torg (grande place du marché) — Face nord** → `building__torg@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a large Norse market square: a paved yard surrounded by wooden stalls with red, blue, yellow and green awnings, goods on tables, a tall standing stone in the centre.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Torg (grande place du marché) — Face ouest** → `building__torg@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a large Norse market square: a paved yard surrounded by wooden stalls with red, blue, yellow and green awnings, goods on tables, a tall standing stone in the centre.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Puits (1×1) — Face principale** → `building__well.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small round stone well with a wooden frame and a bucket.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Puits (1×1) — Face est** → `building__well@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small round stone well with a wooden frame and a bucket.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Puits (1×1) — Face nord** → `building__well@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small round stone well with a wooden frame and a bucket.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Puits (1×1) — Face ouest** → `building__well@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small round stone well with a wooden frame and a bucket.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hutte de la guérisseuse (2×2) — Face principale** → `building__healer_hut.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking healer's hut with a herb garden and hanging dried herbs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hutte de la guérisseuse (2×2) — Face est** → `building__healer_hut@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking healer's hut with a herb garden and hanging dried herbs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hutte de la guérisseuse (2×2) — Face nord** → `building__healer_hut@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking healer's hut with a herb garden and hanging dried herbs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hutte de la guérisseuse (2×2) — Face ouest** → `building__healer_hut@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking healer's hut with a herb garden and hanging dried herbs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison du guet (1×1) — Face principale** → `building__watch_house.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Viking watchtower with a bell and a fire brazier, water buckets beside it.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison du guet (1×1) — Face est** → `building__watch_house@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Viking watchtower with a bell and a fire brazier, water buckets beside it.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison du guet (1×1) — Face nord** → `building__watch_house@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Viking watchtower with a bell and a fire brazier, water buckets beside it.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison du guet (1×1) — Face ouest** → `building__watch_house@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Viking watchtower with a bell and a fire brazier, water buckets beside it.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hydromellerie / salle des fêtes (3×3) — Face principale** → `building__mead_hall.png`

```text
Hand-painted isometric game art for a Viking city-building game: a festive Viking mead hall with carved gables, barrels of mead and banners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hydromellerie / salle des fêtes (3×3) — Face est** → `building__mead_hall@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a festive Viking mead hall with carved gables, barrels of mead and banners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hydromellerie / salle des fêtes (3×3) — Face nord** → `building__mead_hall@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a festive Viking mead hall with carved gables, barrels of mead and banners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hydromellerie / salle des fêtes (3×3) — Face ouest** → `building__mead_hall@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a festive Viking mead hall with carved gables, barrels of mead and banners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple d'Odin (3×3) — Face principale** → `building__temple_odin.png`

```text
Hand-painted isometric game art for a Viking city-building game: a dark wooden stave church temple to Odin with three tiers of steep roofs, dragon heads and raven symbols.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple d'Odin (3×3) — Face est** → `building__temple_odin@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a dark wooden stave church temple to Odin with three tiers of steep roofs, dragon heads and raven symbols.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple d'Odin (3×3) — Face nord** → `building__temple_odin@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a dark wooden stave church temple to Odin with three tiers of steep roofs, dragon heads and raven symbols.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple d'Odin (3×3) — Face ouest** → `building__temple_odin@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a dark wooden stave church temple to Odin with three tiers of steep roofs, dragon heads and raven symbols.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Thor (3×3) — Face principale** → `building__temple_thor.png`

```text
Hand-painted isometric game art for a Viking city-building game: a stave church temple to Thor with steep roofs, dragon heads and a golden hammer symbol.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Thor (3×3) — Face est** → `building__temple_thor@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a stave church temple to Thor with steep roofs, dragon heads and a golden hammer symbol.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Thor (3×3) — Face nord** → `building__temple_thor@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a stave church temple to Thor with steep roofs, dragon heads and a golden hammer symbol.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Thor (3×3) — Face ouest** → `building__temple_thor@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a stave church temple to Thor with steep roofs, dragon heads and a golden hammer symbol.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Freyja (3×3) — Face principale** → `building__temple_freyja.png`

```text
Hand-painted isometric game art for a Viking city-building game: a stave church temple to Freyja with steep roofs, flower garlands and a golden falcon symbol.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Freyja (3×3) — Face est** → `building__temple_freyja@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a stave church temple to Freyja with steep roofs, flower garlands and a golden falcon symbol.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Freyja (3×3) — Face nord** → `building__temple_freyja@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a stave church temple to Freyja with steep roofs, flower garlands and a golden falcon symbol.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Freyja (3×3) — Face ouest** → `building__temple_freyja@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a stave church temple to Freyja with steep roofs, flower garlands and a golden falcon symbol.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Tyr — Face principale** → `building__temple_tyr.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Tyr, god of war: dark timber, iron-grey shingle roof, a sword and round shield carved above the door, red banners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Tyr — Face est** → `building__temple_tyr@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Tyr, god of war: dark timber, iron-grey shingle roof, a sword and round shield carved above the door, red banners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Tyr — Face nord** → `building__temple_tyr@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Tyr, god of war: dark timber, iron-grey shingle roof, a sword and round shield carved above the door, red banners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Tyr — Face ouest** → `building__temple_tyr@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Tyr, god of war: dark timber, iron-grey shingle roof, a sword and round shield carved above the door, red banners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Njord — Face principale** → `building__temple_njord.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Njord: sea-green timber, ship prows carved on the gables, nets and oars hung by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Njord — Face est** → `building__temple_njord@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Njord: sea-green timber, ship prows carved on the gables, nets and oars hung by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Njord — Face nord** → `building__temple_njord@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Njord: sea-green timber, ship prows carved on the gables, nets and oars hung by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Njord — Face ouest** → `building__temple_njord@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Njord: sea-green timber, ship prows carved on the gables, nets and oars hung by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Frigg — Face principale** → `building__temple_frigg.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Frigg: dark rose-stained timber, spindles and distaffs carved on the door, warm hearth glow.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Frigg — Face est** → `building__temple_frigg@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Frigg: dark rose-stained timber, spindles and distaffs carved on the door, warm hearth glow.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Frigg — Face nord** → `building__temple_frigg@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Frigg: dark rose-stained timber, spindles and distaffs carved on the door, warm hearth glow.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Frigg — Face ouest** → `building__temple_frigg@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Frigg: dark rose-stained timber, spindles and distaffs carved on the door, warm hearth glow.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Heimdall — Face principale** → `building__temple_heimdall.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Heimdall: pale timber, a great golden horn carved above the door, rainbow-painted ridge.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Heimdall — Face est** → `building__temple_heimdall@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Heimdall: pale timber, a great golden horn carved above the door, rainbow-painted ridge.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Heimdall — Face nord** → `building__temple_heimdall@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Heimdall: pale timber, a great golden horn carved above the door, rainbow-painted ridge.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Heimdall — Face ouest** → `building__temple_heimdall@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Heimdall: pale timber, a great golden horn carved above the door, rainbow-painted ridge.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Skadi — Face principale** → `building__temple_skadi.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Skadi: frost-blue timber, bows and skis carved on the walls, snowy roof.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Skadi — Face est** → `building__temple_skadi@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Skadi: frost-blue timber, bows and skis carved on the walls, snowy roof.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Skadi — Face nord** → `building__temple_skadi@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Skadi: frost-blue timber, bows and skis carved on the walls, snowy roof.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Skadi — Face ouest** → `building__temple_skadi@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Skadi: frost-blue timber, bows and skis carved on the walls, snowy roof.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Jardin (1×1) — Face principale** → `building__garden.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Nordic garden with wildflowers and a white birch tree.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Jardin (1×1) — Face est** → `building__garden@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Nordic garden with wildflowers and a white birch tree.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Jardin (1×1) — Face nord** → `building__garden@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Nordic garden with wildflowers and a white birch tree.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Jardin (1×1) — Face ouest** → `building__garden@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Nordic garden with wildflowers and a white birch tree.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pierre runique (1×1) — Face principale** → `building__runestone.png`

```text
Hand-painted isometric game art for a Viking city-building game: a tall carved Viking runestone with a red-painted serpent ribbon of runes, on a grassy base.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pierre runique (1×1) — Face est** → `building__runestone@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a tall carved Viking runestone with a red-painted serpent ribbon of runes, on a grassy base.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pierre runique (1×1) — Face nord** → `building__runestone@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a tall carved Viking runestone with a red-painted serpent ribbon of runes, on a grassy base.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pierre runique (1×1) — Face ouest** → `building__runestone@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a tall carved Viking runestone with a red-painted serpent ribbon of runes, on a grassy base.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle du roi (3×3, unique) — Face principale** → `building__royal_hall.png`

```text
Hand-painted isometric game art for a Viking city-building game: the king's great hall: the grandest Viking longhouse, gilded dragon-head gables, royal blue banner, carved pillars.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle du roi (3×3, unique) — Face est** → `building__royal_hall@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: the king's great hall: the grandest Viking longhouse, gilded dragon-head gables, royal blue banner, carved pillars.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle du roi (3×3, unique) — Face nord** → `building__royal_hall@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: the king's great hall: the grandest Viking longhouse, gilded dragon-head gables, royal blue banner, carved pillars.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle du roi (3×3, unique) — Face ouest** → `building__royal_hall@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: the king's great hall: the grandest Viking longhouse, gilded dragon-head gables, royal blue banner, carved pillars.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison du collecteur (2×2) — Face principale** → `building__tax_office.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking tax collector's house with an iron-bound chest of silver coins by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison du collecteur (2×2) — Face est** → `building__tax_office@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking tax collector's house with an iron-bound chest of silver coins by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison du collecteur (2×2) — Face nord** → `building__tax_office@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking tax collector's house with an iron-bound chest of silver coins by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison du collecteur (2×2) — Face ouest** → `building__tax_office@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking tax collector's house with an iron-bound chest of silver coins by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Poste de garde (1×1) — Face principale** → `building__guard_post.png`

```text
Hand-painted isometric game art for a Viking city-building game: a tall wooden Viking watchtower with a red pennant.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Poste de garde (1×1) — Face est** → `building__guard_post@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a tall wooden Viking watchtower with a red pennant.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Poste de garde (1×1) — Face nord** → `building__guard_post@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a tall wooden Viking watchtower with a red pennant.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Poste de garde (1×1) — Face ouest** → `building__guard_post@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a tall wooden Viking watchtower with a red pennant.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle des guerriers (3×3) — Face principale** → `building__warrior_hall.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking warriors' hall with painted round shields along the walls and weapon racks.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle des guerriers (3×3) — Face est** → `building__warrior_hall@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking warriors' hall with painted round shields along the walls and weapon racks.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle des guerriers (3×3) — Face nord** → `building__warrior_hall@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking warriors' hall with painted round shields along the walls and weapon racks.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle des guerriers (3×3) — Face ouest** → `building__warrior_hall@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking warriors' hall with painted round shields along the walls and weapon racks.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Bergerie — Face principale** → `building__sheepfold.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse sheepfold: wooden fenced paddock with fluffy white sheep and a small thatched shelter.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Bergerie — Face est** → `building__sheepfold@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse sheepfold: wooden fenced paddock with fluffy white sheep and a small thatched shelter.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Bergerie — Face nord** → `building__sheepfold@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse sheepfold: wooden fenced paddock with fluffy white sheep and a small thatched shelter.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Bergerie — Face ouest** → `building__sheepfold@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse sheepfold: wooden fenced paddock with fluffy white sheep and a small thatched shelter.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Rucher — Face principale** → `building__apiary.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse apiary: four woven straw beehives (skeps) on a flowery meadow patch.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Rucher — Face est** → `building__apiary@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse apiary: four woven straw beehives (skeps) on a flowery meadow patch.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Rucher — Face nord** → `building__apiary@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse apiary: four woven straw beehives (skeps) on a flowery meadow patch.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Rucher — Face ouest** → `building__apiary@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse apiary: four woven straw beehives (skeps) on a flowery meadow patch.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chasseur de phoques — Face principale** → `building__sealer.png`

```text
Hand-painted isometric game art for a Viking city-building game: a seal hunter's shore hut: small turf-roofed hut, an iron cauldron rendering blubber with steam, oil barrels.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chasseur de phoques — Face est** → `building__sealer@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a seal hunter's shore hut: small turf-roofed hut, an iron cauldron rendering blubber with steam, oil barrels.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chasseur de phoques — Face nord** → `building__sealer@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a seal hunter's shore hut: small turf-roofed hut, an iron cauldron rendering blubber with steam, oil barrels.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chasseur de phoques — Face ouest** → `building__sealer@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a seal hunter's shore hut: small turf-roofed hut, an iron cauldron rendering blubber with steam, oil barrels.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Brasserie d'hydromel — Face principale** → `building__mead_brewery.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse mead brewery: timber longhouse with thatched roof and a row of oak barrels with golden tops in front.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Brasserie d'hydromel — Face est** → `building__mead_brewery@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse mead brewery: timber longhouse with thatched roof and a row of oak barrels with golden tops in front.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Brasserie d'hydromel — Face nord** → `building__mead_brewery@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse mead brewery: timber longhouse with thatched roof and a row of oak barrels with golden tops in front.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Brasserie d'hydromel — Face ouest** → `building__mead_brewery@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse mead brewery: timber longhouse with thatched roof and a row of oak barrels with golden tops in front.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Forge — Face principale** → `building__smithy.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse smithy: low stone workshop with dark slate roof, a chimney, a glowing forge and an anvil in front.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Forge — Face est** → `building__smithy@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse smithy: low stone workshop with dark slate roof, a chimney, a glowing forge and an anvil in front.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Forge — Face nord** → `building__smithy@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse smithy: low stone workshop with dark slate roof, a chimney, a glowing forge and an anvil in front.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Forge — Face ouest** → `building__smithy@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse smithy: low stone workshop with dark slate roof, a chimney, a glowing forge and an anvil in front.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sauna — Face principale** → `building__sauna.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Nordic log sauna with turf roof, a stone chimney releasing steam and a wooden tub of cold water.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sauna — Face est** → `building__sauna@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Nordic log sauna with turf roof, a stone chimney releasing steam and a wooden tub of cold water.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sauna — Face nord** → `building__sauna@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Nordic log sauna with turf roof, a stone chimney releasing steam and a wooden tub of cold water.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sauna — Face ouest** → `building__sauna@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Nordic log sauna with turf roof, a stone chimney releasing steam and a wooden tub of cold water.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle des sagas — Face principale** → `building__skald_hall.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse saga house: carved timber hall with green turf roof, a campfire and wooden benches in front where tales are told.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle des sagas — Face est** → `building__skald_hall@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse saga house: carved timber hall with green turf roof, a campfire and wooden benches in front where tales are told.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle des sagas — Face nord** → `building__skald_hall@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse saga house: carved timber hall with green turf roof, a campfire and wooden benches in front where tales are told.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle des sagas — Face ouest** → `building__skald_hall@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse saga house: carved timber hall with green turf roof, a campfire and wooden benches in front where tales are told.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**École des skaldes — Face principale** → `building__skald_school.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse school of skalds: a thatched timber hall with an open porch where young poets practise with a wooden harp and a bronze lur horn.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**École des skaldes — Face est** → `building__skald_school@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse school of skalds: a thatched timber hall with an open porch where young poets practise with a wooden harp and a bronze lur horn.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**École des skaldes — Face nord** → `building__skald_school@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse school of skalds: a thatched timber hall with an open porch where young poets practise with a wooden harp and a bronze lur horn.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**École des skaldes — Face ouest** → `building__skald_school@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse school of skalds: a thatched timber hall with an open porch where young poets practise with a wooden harp and a bronze lur horn.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**École des runes — Face principale** → `building__rune_school.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse rune school: a turf-roofed timber house with small practice runestones in front and a carver at work.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**École des runes — Face est** → `building__rune_school@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse rune school: a turf-roofed timber house with small practice runestones in front and a carver at work.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**École des runes — Face nord** → `building__rune_school@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse rune school: a turf-roofed timber house with small practice runestones in front and a carver at work.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**École des runes — Face ouest** → `building__rune_school@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse rune school: a turf-roofed timber house with small practice runestones in front and a carver at work.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pierre du Thing — Face principale** → `building__thing_stone.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse Thing assembly site: a ring of standing stones on a grassy mound around a tall law stone, with a red banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pierre du Thing — Face est** → `building__thing_stone@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse Thing assembly site: a ring of standing stones on a grassy mound around a tall law stone, with a red banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pierre du Thing — Face nord** → `building__thing_stone@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse Thing assembly site: a ring of standing stones on a grassy mound around a tall law stone, with a red banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pierre du Thing — Face ouest** → `building__thing_stone@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse Thing assembly site: a ring of standing stones on a grassy mound around a tall law stone, with a red banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Cour d'entraînement — Face principale** → `building__training_yard.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse training yard: a small thatched hut, wooden training posts, an archery target and a sand patch for wrestling.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Cour d'entraînement — Face est** → `building__training_yard@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse training yard: a small thatched hut, wooden training posts, an archery target and a sand patch for wrestling.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Cour d'entraînement — Face nord** → `building__training_yard@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse training yard: a small thatched hut, wooden training posts, an archery target and a sand patch for wrestling.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Cour d'entraînement — Face ouest** → `building__training_yard@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse training yard: a small thatched hut, wooden training posts, an archery target and a sand patch for wrestling.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Champ des jeux — Face principale** → `building__games_field.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse games field: a sand wrestling ring surrounded by a low wooden fence, a timber grandstand and a red banner on a tall pole.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Champ des jeux — Face est** → `building__games_field@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse games field: a sand wrestling ring surrounded by a low wooden fence, a timber grandstand and a red banner on a tall pole.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Champ des jeux — Face nord** → `building__games_field@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse games field: a sand wrestling ring surrounded by a low wooden fence, a timber grandstand and a red banner on a tall pole.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Champ des jeux — Face ouest** → `building__games_field@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse games field: a sand wrestling ring surrounded by a low wooden fence, a timber grandstand and a red banner on a tall pole.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire d'Odin — Face principale** → `building__sanctuary_odin.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Odin: a huge three-tiered stave church of dark timber with dragon-head gables, a tall spire topped by a raven, a stone forecourt with a spear-bearing idol and fire braziers at the corners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire d'Odin — Face est** → `building__sanctuary_odin@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Odin: a huge three-tiered stave church of dark timber with dragon-head gables, a tall spire topped by a raven, a stone forecourt with a spear-bearing idol and fire braziers at the corners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire d'Odin — Face nord** → `building__sanctuary_odin@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Odin: a huge three-tiered stave church of dark timber with dragon-head gables, a tall spire topped by a raven, a stone forecourt with a spear-bearing idol and fire braziers at the corners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire d'Odin — Face ouest** → `building__sanctuary_odin@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Odin: a huge three-tiered stave church of dark timber with dragon-head gables, a tall spire topped by a raven, a stone forecourt with a spear-bearing idol and fire braziers at the corners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Thor — Face principale** → `building__sanctuary_thor.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Thor: a huge three-tiered stave church of dark timber, golden hammer emblem on the spire, stone forecourt with a great iron hammer statue and fire braziers at the corners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Thor — Face est** → `building__sanctuary_thor@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Thor: a huge three-tiered stave church of dark timber, golden hammer emblem on the spire, stone forecourt with a great iron hammer statue and fire braziers at the corners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Thor — Face nord** → `building__sanctuary_thor@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Thor: a huge three-tiered stave church of dark timber, golden hammer emblem on the spire, stone forecourt with a great iron hammer statue and fire braziers at the corners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Thor — Face ouest** → `building__sanctuary_thor@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Thor: a huge three-tiered stave church of dark timber, golden hammer emblem on the spire, stone forecourt with a great iron hammer statue and fire braziers at the corners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Freyja — Face principale** → `building__sanctuary_freyja.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Freyja: a huge three-tiered stave church with green-tinted shingle roofs, flower garden and golden falcon emblem, a stone forecourt with a statue of the goddess with two cats and fire braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Freyja — Face est** → `building__sanctuary_freyja@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Freyja: a huge three-tiered stave church with green-tinted shingle roofs, flower garden and golden falcon emblem, a stone forecourt with a statue of the goddess with two cats and fire braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Freyja — Face nord** → `building__sanctuary_freyja@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Freyja: a huge three-tiered stave church with green-tinted shingle roofs, flower garden and golden falcon emblem, a stone forecourt with a statue of the goddess with two cats and fire braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Freyja — Face ouest** → `building__sanctuary_freyja@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Freyja: a huge three-tiered stave church with green-tinted shingle roofs, flower garden and golden falcon emblem, a stone forecourt with a statue of the goddess with two cats and fire braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Tyr — Face principale** → `building__sanctuary_tyr.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Tyr: a huge tiered stave church of dark timber with iron-grey roofs, a giant sword monument in a stone forecourt, red war banners and fire braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Tyr — Face est** → `building__sanctuary_tyr@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Tyr: a huge tiered stave church of dark timber with iron-grey roofs, a giant sword monument in a stone forecourt, red war banners and fire braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Tyr — Face nord** → `building__sanctuary_tyr@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Tyr: a huge tiered stave church of dark timber with iron-grey roofs, a giant sword monument in a stone forecourt, red war banners and fire braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Tyr — Face ouest** → `building__sanctuary_tyr@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Tyr: a huge tiered stave church of dark timber with iron-grey roofs, a giant sword monument in a stone forecourt, red war banners and fire braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Njord — Face principale** → `building__sanctuary_njord.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Njord: a huge tiered stave church, sea-green timber, ship prows carved on the gables, nets and oars hung by the door, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Njord — Face est** → `building__sanctuary_njord@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Njord: a huge tiered stave church, sea-green timber, ship prows carved on the gables, nets and oars hung by the door, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Njord — Face nord** → `building__sanctuary_njord@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Njord: a huge tiered stave church, sea-green timber, ship prows carved on the gables, nets and oars hung by the door, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Njord — Face ouest** → `building__sanctuary_njord@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Njord: a huge tiered stave church, sea-green timber, ship prows carved on the gables, nets and oars hung by the door, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Frigg — Face principale** → `building__sanctuary_frigg.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Frigg: a huge tiered stave church, dark rose-stained timber, spindles and distaffs carved on the door, warm hearth glow, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Frigg — Face est** → `building__sanctuary_frigg@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Frigg: a huge tiered stave church, dark rose-stained timber, spindles and distaffs carved on the door, warm hearth glow, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Frigg — Face nord** → `building__sanctuary_frigg@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Frigg: a huge tiered stave church, dark rose-stained timber, spindles and distaffs carved on the door, warm hearth glow, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Frigg — Face ouest** → `building__sanctuary_frigg@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Frigg: a huge tiered stave church, dark rose-stained timber, spindles and distaffs carved on the door, warm hearth glow, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Heimdall — Face principale** → `building__sanctuary_heimdall.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Heimdall: a huge tiered stave church, pale timber, a great golden horn carved above the door, rainbow-painted ridge, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Heimdall — Face est** → `building__sanctuary_heimdall@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Heimdall: a huge tiered stave church, pale timber, a great golden horn carved above the door, rainbow-painted ridge, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Heimdall — Face nord** → `building__sanctuary_heimdall@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Heimdall: a huge tiered stave church, pale timber, a great golden horn carved above the door, rainbow-painted ridge, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Heimdall — Face ouest** → `building__sanctuary_heimdall@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Heimdall: a huge tiered stave church, pale timber, a great golden horn carved above the door, rainbow-painted ridge, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Skadi — Face principale** → `building__sanctuary_skadi.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Skadi: a huge tiered stave church, frost-blue timber, bows and skis carved on the walls, snowy roof, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Skadi — Face est** → `building__sanctuary_skadi@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Skadi: a huge tiered stave church, frost-blue timber, bows and skis carved on the walls, snowy roof, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Skadi — Face nord** → `building__sanctuary_skadi@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Skadi: a huge tiered stave church, frost-blue timber, bows and skis carved on the walls, snowy roof, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Skadi — Face ouest** → `building__sanctuary_skadi@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Skadi: a huge tiered stave church, frost-blue timber, bows and skis carved on the walls, snowy roof, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Sigurd — Face principale** → `building__hall_sigurd.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Sigurd the dragon slayer: a large carved timber longhouse, a red banner with a golden dragon on a tall pole, a dragon skull trophy by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Sigurd — Face est** → `building__hall_sigurd@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Sigurd the dragon slayer: a large carved timber longhouse, a red banner with a golden dragon on a tall pole, a dragon skull trophy by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Sigurd — Face nord** → `building__hall_sigurd@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Sigurd the dragon slayer: a large carved timber longhouse, a red banner with a golden dragon on a tall pole, a dragon skull trophy by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Sigurd — Face ouest** → `building__hall_sigurd@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Sigurd the dragon slayer: a large carved timber longhouse, a red banner with a golden dragon on a tall pole, a dragon skull trophy by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Brynhild — Face principale** → `building__hall_brynhild.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Brynhild the valkyrie: a pale timber longhouse with white wing carvings on the gables, a light blue banner, shields and spears by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Brynhild — Face est** → `building__hall_brynhild@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Brynhild the valkyrie: a pale timber longhouse with white wing carvings on the gables, a light blue banner, shields and spears by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Brynhild — Face nord** → `building__hall_brynhild@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Brynhild the valkyrie: a pale timber longhouse with white wing carvings on the gables, a light blue banner, shields and spears by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Brynhild — Face ouest** → `building__hall_brynhild@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Brynhild the valkyrie: a pale timber longhouse with white wing carvings on the gables, a light blue banner, shields and spears by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Beowulf — Face principale** → `building__hall_beowulf.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Beowulf the monster slayer: a sturdy timber mead-hall with green turf roof, a huge monster claw hung above the door, silver banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Beowulf — Face est** → `building__hall_beowulf@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Beowulf the monster slayer: a sturdy timber mead-hall with green turf roof, a huge monster claw hung above the door, silver banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Beowulf — Face nord** → `building__hall_beowulf@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Beowulf the monster slayer: a sturdy timber mead-hall with green turf roof, a huge monster claw hung above the door, silver banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Beowulf — Face ouest** → `building__hall_beowulf@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Beowulf the monster slayer: a sturdy timber mead-hall with green turf roof, a huge monster claw hung above the door, silver banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Ragnar — Face principale** → `building__hall_ragnar.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Ragnar the sea king: a timber longhouse with a dragon-prow ornament, a blue banner with a raven, oars and round shields along the wall.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Ragnar — Face est** → `building__hall_ragnar@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Ragnar the sea king: a timber longhouse with a dragon-prow ornament, a blue banner with a raven, oars and round shields along the wall.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Ragnar — Face nord** → `building__hall_ragnar@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Ragnar the sea king: a timber longhouse with a dragon-prow ornament, a blue banner with a raven, oars and round shields along the wall.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Ragnar — Face ouest** → `building__hall_ragnar@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Ragnar the sea king: a timber longhouse with a dragon-prow ornament, a blue banner with a raven, oars and round shields along the wall.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chantier naval — Face principale** → `building__shipyard.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking shipyard on the shore: a wooden slipway with a longship under construction (dragon prow, striped red sail), a small turf-roofed shed, stacked logs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chantier naval — Face est** → `building__shipyard@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking shipyard on the shore: a wooden slipway with a longship under construction (dragon prow, striped red sail), a small turf-roofed shed, stacked logs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chantier naval — Face nord** → `building__shipyard@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking shipyard on the shore: a wooden slipway with a longship under construction (dragon prow, striped red sail), a small turf-roofed shed, stacked logs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chantier naval — Face ouest** → `building__shipyard@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking shipyard on the shore: a wooden slipway with a longship under construction (dragon prow, striped red sail), a small turf-roofed shed, stacked logs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Palissade — Face principale** → `building__palisade.png`

```text
Hand-painted isometric game art for a Viking city-building game: one segment of a Norse wooden palisade: a row of sharpened vertical log stakes bound with rope, on a small earth bank.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Palissade — Face est** → `building__palisade@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: one segment of a Norse wooden palisade: a row of sharpened vertical log stakes bound with rope, on a small earth bank.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Palissade — Face nord** → `building__palisade@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: one segment of a Norse wooden palisade: a row of sharpened vertical log stakes bound with rope, on a small earth bank.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Palissade — Face ouest** → `building__palisade@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: one segment of a Norse wooden palisade: a row of sharpened vertical log stakes bound with rope, on a small earth bank.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Mur de pierre — Face principale** → `building__stone_wall.png`

```text
Hand-painted isometric game art for a Viking city-building game: one segment of a dry-stone Norse rampart wall with simple crenellations, grey fieldstones and moss.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Mur de pierre — Face est** → `building__stone_wall@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: one segment of a dry-stone Norse rampart wall with simple crenellations, grey fieldstones and moss.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Mur de pierre — Face nord** → `building__stone_wall@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: one segment of a dry-stone Norse rampart wall with simple crenellations, grey fieldstones and moss.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Mur de pierre — Face ouest** → `building__stone_wall@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: one segment of a dry-stone Norse rampart wall with simple crenellations, grey fieldstones and moss.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Porte fortifiée — Face principale** → `building__wall_gate.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small fortified Norse gate: two stone pillars, a heavy timber lintel carved with knotwork, open oak doors, a dirt path through.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Porte fortifiée — Face est** → `building__wall_gate@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small fortified Norse gate: two stone pillars, a heavy timber lintel carved with knotwork, open oak doors, a dirt path through.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Porte fortifiée — Face nord** → `building__wall_gate@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small fortified Norse gate: two stone pillars, a heavy timber lintel carved with knotwork, open oak doors, a dirt path through.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Porte fortifiée — Face ouest** → `building__wall_gate@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small fortified Norse gate: two stone pillars, a heavy timber lintel carved with knotwork, open oak doors, a dirt path through.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Tour de guet — Face principale** → `building__watch_tower.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse watch tower: square stone base, timber lookout platform with railings, steep shingled pyramid roof, a horn hanging, an archer on watch.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Tour de guet — Face est** → `building__watch_tower@east.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse watch tower: square stone base, timber lookout platform with railings, steep shingled pyramid roof, a horn hanging, an archer on watch.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Tour de guet — Face nord** → `building__watch_tower@north.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse watch tower: square stone base, timber lookout platform with railings, steep shingled pyramid roof, a horn hanging, an archer on watch.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Tour de guet — Face ouest** → `building__watch_tower@west.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse watch tower: square stone base, timber lookout platform with railings, steep shingled pyramid roof, a horn hanging, an archer on watch.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: bright northern summer.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

## Hiver (facultatif)

### Sols

**Sol d'herbe (tuile) — planche de 4 variantes** → `terrain__grass.sheet@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a sprite sheet of FOUR different variations of a perfectly flat diamond ground tile (no height, no objects): a single flat isometric ground tile of short northern meadow grass with a few tiny wildflowers, seamless edges.
Layout: a 2×2 grid. The image is split into four equal quarters; put exactly one variation in each quarter, centred in it, entirely inside it, with wide empty margins so that nothing crosses into another quarter. The four variations must differ (shape, details) but share the same size, style, angle and lighting.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. In each quarter, the footprint diamond is about 90% of the quarter's width.
Background: one uniform flat pure white (#FFFFFF) everywhere around and between the four variations; no ground, no scenery, no grid lines, no borders.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sable du rivage (tuile)** → `terrain__sand@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: one ground tile showing a single flat isometric ground tile of pale shore sand and pebbles, seamless edges.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The tile is perfectly flat (no height, no objects) and its diamond fills the full width of the image: left and right corners touch the image edges.
Background: fully transparent outside the diamond (PNG with alpha).
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Eau du fjord (tuile) — planche de 4 variantes** → `terrain__water.sheet@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a sprite sheet of FOUR different variations of a perfectly flat diamond ground tile (no height, no objects): a single flat isometric tile of deep blue-green fjord water with subtle ripples, seamless edges.
Layout: a 2×2 grid. The image is split into four equal quarters; put exactly one variation in each quarter, centred in it, entirely inside it, with wide empty margins so that nothing crosses into another quarter. The four variations must differ (shape, details) but share the same size, style, angle and lighting.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. In each quarter, the footprint diamond is about 90% of the quarter's width.
Background: one uniform flat pure white (#FFFFFF) everywhere around and between the four variations; no ground, no scenery, no grid lines, no borders.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sol de forêt sous les arbres (tuile)** → `terrain__forest@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: one ground tile showing a single flat isometric ground tile of dark forest floor with moss and pine needles, seamless edges.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The tile is perfectly flat (no height, no objects) and its diamond fills the full width of the image: left and right corners touch the image edges.
Background: fully transparent outside the diamond (PNG with alpha).
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sol rocheux (tuile)** → `terrain__rock@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: one ground tile showing a single flat isometric ground tile of grey rocky ground with lichen, seamless edges.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The tile is perfectly flat (no height, no objects) and its diamond fills the full width of the image: left and right corners touch the image edges.
Background: fully transparent outside the diamond (PNG with alpha).
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pré fertile (tuile) — planche de 4 variantes** → `terrain__meadow.sheet@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a sprite sheet of FOUR different variations of a perfectly flat diamond ground tile (no height, no objects): a single flat isometric ground tile of lush fertile green meadow with clover and many small wildflowers, seamless edges.
Layout: a 2×2 grid. The image is split into four equal quarters; put exactly one variation in each quarter, centred in it, entirely inside it, with wide empty margins so that nothing crosses into another quarter. The four variations must differ (shape, details) but share the same size, style, angle and lighting.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. In each quarter, the footprint diamond is about 90% of the quarter's width.
Background: one uniform flat pure white (#FFFFFF) everywhere around and between the four variations; no ground, no scenery, no grid lines, no borders.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

### Décor

**Sapin (une ou deux par tuile) — planche de 4 variantes** → `decor__tree.sheet@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a sprite sheet of FOUR different variations of one or two tall Nordic spruce trees standing on a small patch of forest floor, standing on a one-tile diamond footprint.
Layout: a 2×2 grid. The image is split into four equal quarters; put exactly one variation in each quarter, centred in it, entirely inside it, with wide empty margins so that nothing crosses into another quarter. The four variations must differ (shape, details) but share the same size, style, angle and lighting.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. In each quarter, the footprint diamond is about 90% of the quarter's width.
Background: one uniform flat pure white (#FFFFFF) everywhere around and between the four variations; no ground, no scenery, no grid lines, no borders.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Souche d'arbre abattu — planche de 4 variantes** → `decor__stump.sheet@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a sprite sheet of FOUR different variations of a freshly cut tree stump with wood chips and a small sapling regrowing, standing on a one-tile diamond footprint.
Layout: a 2×2 grid. The image is split into four equal quarters; put exactly one variation in each quarter, centred in it, entirely inside it, with wide empty margins so that nothing crosses into another quarter. The four variations must differ (shape, details) but share the same size, style, angle and lighting.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. In each quarter, the footprint diamond is about 90% of the quarter's width.
Background: one uniform flat pure white (#FFFFFF) everywhere around and between the four variations; no ground, no scenery, no grid lines, no borders.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Gros rocher — planche de 4 variantes** → `decor__rock.sheet@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a sprite sheet of FOUR different variations of a large grey granite boulder with moss and lichen, minable, standing on a one-tile diamond footprint.
Layout: a 2×2 grid. The image is split into four equal quarters; put exactly one variation in each quarter, centred in it, entirely inside it, with wide empty margins so that nothing crosses into another quarter. The four variations must differ (shape, details) but share the same size, style, angle and lighting.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. In each quarter, the footprint diamond is about 90% of the quarter's width.
Background: one uniform flat pure white (#FFFFFF) everywhere around and between the four variations; no ground, no scenery, no grid lines, no borders.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Montagne (pic) — planche de 4 variantes** → `decor__mountain.sheet@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a sprite sheet of FOUR different variations of a steep rocky Nordic mountain peak with grey granite cliffs, scree at its foot and a snow cap, standing on one tile, standing on a one-tile diamond footprint.
Layout: a 2×2 grid. The image is split into four equal quarters; put exactly one variation in each quarter, centred in it, entirely inside it, with wide empty margins so that nothing crosses into another quarter. The four variations must differ (shape, details) but share the same size, style, angle and lighting.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. In each quarter, the footprint diamond is about 90% of the quarter's width.
Background: one uniform flat pure white (#FFFFFF) everywhere around and between the four variations; no ground, no scenery, no grid lines, no borders.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Volcan** → `decor__volcano@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: an Icelandic volcano: a dark basalt cone with a glowing orange crater, lava streaks and a column of grey smoke.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Bosquet de bouleaux — planche de 4 variantes** → `decor__birch.sheet@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a sprite sheet of FOUR different variations of a small grove of two Nordic birch trees with white spotted trunks and light green leaves, standing on a one-tile diamond footprint.
Layout: a 2×2 grid. The image is split into four equal quarters; put exactly one variation in each quarter, centred in it, entirely inside it, with wide empty margins so that nothing crosses into another quarter. The four variations must differ (shape, details) but share the same size, style, angle and lighting.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. In each quarter, the footprint diamond is about 90% of the quarter's width.
Background: one uniform flat pure white (#FFFFFF) everywhere around and between the four variations; no ground, no scenery, no grid lines, no borders.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

### Maisons

**Parcelle vide en attente de colons — Face principale** → `house__empty@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: an empty 2x2 building plot marked with wooden stakes and a rope, a small pile of logs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Parcelle vide en attente de colons — Face est** → `house__empty@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: an empty 2x2 building plot marked with wooden stakes and a rope, a small pile of logs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Parcelle vide en attente de colons — Face nord** → `house__empty@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: an empty 2x2 building plot marked with wooden stakes and a rope, a small pile of logs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Parcelle vide en attente de colons — Face ouest** → `house__empty@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: an empty 2x2 building plot marked with wooden stakes and a rope, a small pile of logs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hutte (niveau 1) — Face principale** → `house__level-0@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a tiny poor Viking peasant hut with a sagging thatched roof and wattle walls.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hutte (niveau 1) — Face est** → `house__level-0@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a tiny poor Viking peasant hut with a sagging thatched roof and wattle walls.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hutte (niveau 1) — Face nord** → `house__level-0@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a tiny poor Viking peasant hut with a sagging thatched roof and wattle walls.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hutte (niveau 1) — Face ouest** → `house__level-0@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a tiny poor Viking peasant hut with a sagging thatched roof and wattle walls.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chaumière (niveau 2) — Face principale** → `house__level-1@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Viking cottage with timber walls and a neat thatched roof, a water bucket by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chaumière (niveau 2) — Face est** → `house__level-1@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Viking cottage with timber walls and a neat thatched roof, a water bucket by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chaumière (niveau 2) — Face nord** → `house__level-1@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Viking cottage with timber walls and a neat thatched roof, a water bucket by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chaumière (niveau 2) — Face ouest** → `house__level-1@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Viking cottage with timber walls and a neat thatched roof, a water bucket by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison longue (niveau 3) — Face principale** → `house__level-2@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking longhouse with dark timber walls and a green turf roof.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison longue (niveau 3) — Face est** → `house__level-2@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking longhouse with dark timber walls and a green turf roof.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison longue (niveau 3) — Face nord** → `house__level-2@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking longhouse with dark timber walls and a green turf roof.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison longue (niveau 3) — Face ouest** → `house__level-2@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking longhouse with dark timber walls and a green turf roof.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison de rondins (niveau 4) — Face principale** → `house__level-3@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a sturdy Viking log house with a turf roof and a stone chimney, firewood stacked outside.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison de rondins (niveau 4) — Face est** → `house__level-3@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a sturdy Viking log house with a turf roof and a stone chimney, firewood stacked outside.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison de rondins (niveau 4) — Face nord** → `house__level-3@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a sturdy Viking log house with a turf roof and a stone chimney, firewood stacked outside.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison de rondins (niveau 4) — Face ouest** → `house__level-3@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a sturdy Viking log house with a turf roof and a stone chimney, firewood stacked outside.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle (niveau 5) — Face principale** → `house__level-4@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a large Viking family hall with carved door posts, turf roof and a small side shed.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle (niveau 5) — Face est** → `house__level-4@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a large Viking family hall with carved door posts, turf roof and a small side shed.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle (niveau 5) — Face nord** → `house__level-4@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a large Viking family hall with carved door posts, turf roof and a small side shed.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle (niveau 5) — Face ouest** → `house__level-4@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a large Viking family hall with carved door posts, turf roof and a small side shed.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Grande halle (niveau 6) — Face principale** → `house__level-5@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a rich Viking great hall with carved dragon gables, gilded ornaments and a shingle roof.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Grande halle (niveau 6) — Face est** → `house__level-5@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a rich Viking great hall with carved dragon gables, gilded ornaments and a shingle roof.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Grande halle (niveau 6) — Face nord** → `house__level-5@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a rich Viking great hall with carved dragon gables, gilded ornaments and a shingle roof.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Grande halle (niveau 6) — Face ouest** → `house__level-5@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a rich Viking great hall with carved dragon gables, gilded ornaments and a shingle roof.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Demeure de jarl (niveau 7) — Face principale** → `house__level-6@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a lavish jarl's manor: big carved hall with red-painted shingle roof, small palisade and a golden banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Demeure de jarl (niveau 7) — Face est** → `house__level-6@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a lavish jarl's manor: big carved hall with red-painted shingle roof, small palisade and a golden banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Demeure de jarl (niveau 7) — Face nord** → `house__level-6@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a lavish jarl's manor: big carved hall with red-painted shingle roof, small palisade and a golden banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Demeure de jarl (niveau 7) — Face ouest** → `house__level-6@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a lavish jarl's manor: big carved hall with red-painted shingle roof, small palisade and a golden banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Domaine de notable (niveau 1) — Face principale** → `house__level-7@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a prosperous Norse noble farmstead on a 3x3 plot: a long turf-roofed hall, a small thatched barn and a low wooden fence around a green yard.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Domaine de notable (niveau 1) — Face est** → `house__level-7@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a prosperous Norse noble farmstead on a 3x3 plot: a long turf-roofed hall, a small thatched barn and a low wooden fence around a green yard.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Domaine de notable (niveau 1) — Face nord** → `house__level-7@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a prosperous Norse noble farmstead on a 3x3 plot: a long turf-roofed hall, a small thatched barn and a low wooden fence around a green yard.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Domaine de notable (niveau 1) — Face ouest** → `house__level-7@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a prosperous Norse noble farmstead on a 3x3 plot: a long turf-roofed hall, a small thatched barn and a low wooden fence around a green yard.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Grand domaine (niveau 2) — Face principale** → `house__level-8@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a rich Norse estate on a 3x3 plot: tall carved hall with red shingle roof and golden dragon finials, a side house, fenced green yard.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Grand domaine (niveau 2) — Face est** → `house__level-8@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a rich Norse estate on a 3x3 plot: tall carved hall with red shingle roof and golden dragon finials, a side house, fenced green yard.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Grand domaine (niveau 2) — Face nord** → `house__level-8@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a rich Norse estate on a 3x3 plot: tall carved hall with red shingle roof and golden dragon finials, a side house, fenced green yard.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Grand domaine (niveau 2) — Face ouest** → `house__level-8@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a rich Norse estate on a 3x3 plot: tall carved hall with red shingle roof and golden dragon finials, a side house, fenced green yard.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hof de jarl (niveau 3) — Face principale** → `house__level-9@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a magnificent Norse jarl's hof on a 3x3 plot: grand carved hall with red shingle roof, golden dragon heads on both gables, a side hall, palisade and a tall golden banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hof de jarl (niveau 3) — Face est** → `house__level-9@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a magnificent Norse jarl's hof on a 3x3 plot: grand carved hall with red shingle roof, golden dragon heads on both gables, a side hall, palisade and a tall golden banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hof de jarl (niveau 3) — Face nord** → `house__level-9@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a magnificent Norse jarl's hof on a 3x3 plot: grand carved hall with red shingle roof, golden dragon heads on both gables, a side hall, palisade and a tall golden banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hof de jarl (niveau 3) — Face ouest** → `house__level-9@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a magnificent Norse jarl's hof on a 3x3 plot: grand carved hall with red shingle roof, golden dragon heads on both gables, a side hall, palisade and a tall golden banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

### Bâtiments

**Avenue — Face principale** → `building__avenue@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: one tile of a Norse paved avenue: flat grey flagstones with two small birch trees at opposite corners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Avenue — Face est** → `building__avenue@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: one tile of a Norse paved avenue: flat grey flagstones with two small birch trees at opposite corners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Avenue — Face nord** → `building__avenue@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: one tile of a Norse paved avenue: flat grey flagstones with two small birch trees at opposite corners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Avenue — Face ouest** → `building__avenue@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: one tile of a Norse paved avenue: flat grey flagstones with two small birch trees at opposite corners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pont — Face principale** → `building__bridge@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: one tile of a Norse wooden bridge deck over water: thick planks on wooden piles, low log railings on two sides, water visible beneath.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pont — Face est** → `building__bridge@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: one tile of a Norse wooden bridge deck over water: thick planks on wooden piles, low log railings on two sides, water visible beneath.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pont — Face nord** → `building__bridge@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: one tile of a Norse wooden bridge deck over water: thick planks on wooden piles, low log railings on two sides, water visible beneath.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pont — Face ouest** → `building__bridge@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: one tile of a Norse wooden bridge deck over water: thick planks on wooden piles, low log railings on two sides, water visible beneath.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Domaine de notable vide (parcelle) — Face principale** → `building__manor@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: an empty fenced 3x3 noble plot with a cleared green yard, a few stacked timbers and a wooden gate, ready for building.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Domaine de notable vide (parcelle) — Face est** → `building__manor@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: an empty fenced 3x3 noble plot with a cleared green yard, a few stacked timbers and a wooden gate, ready for building.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Domaine de notable vide (parcelle) — Face nord** → `building__manor@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: an empty fenced 3x3 noble plot with a cleared green yard, a few stacked timbers and a wooden gate, ready for building.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Domaine de notable vide (parcelle) — Face ouest** → `building__manor@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: an empty fenced 3x3 noble plot with a cleared green yard, a few stacked timbers and a wooden gate, ready for building.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chemin de terre (tuile)** → `building__road@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: one ground tile showing a single flat isometric tile of packed dirt road with cart ruts, seamless edges on all four sides.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The tile is perfectly flat (no height, no objects) and its diamond fills the full width of the image: left and right corners touch the image edges.
Background: fully transparent outside the diamond (PNG with alpha).
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Ferme d'orge (3×3) — Face principale** → `building__barley_farm@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking barley farm: small farmhouse in one corner and furrowed barley fields covering the rest of the plot.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Ferme d'orge (3×3) — Face est** → `building__barley_farm@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking barley farm: small farmhouse in one corner and furrowed barley fields covering the rest of the plot.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Ferme d'orge (3×3) — Face nord** → `building__barley_farm@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking barley farm: small farmhouse in one corner and furrowed barley fields covering the rest of the plot.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Ferme d'orge (3×3) — Face ouest** → `building__barley_farm@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking barley farm: small farmhouse in one corner and furrowed barley fields covering the rest of the plot.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Cabane de pêcheur (2×2, au bord de l'eau) — Face principale** → `building__fishing_hut@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking fishing hut on the shore with drying racks of cod, nets and a small rowing boat.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Cabane de pêcheur (2×2, au bord de l'eau) — Face est** → `building__fishing_hut@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking fishing hut on the shore with drying racks of cod, nets and a small rowing boat.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Cabane de pêcheur (2×2, au bord de l'eau) — Face nord** → `building__fishing_hut@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking fishing hut on the shore with drying racks of cod, nets and a small rowing boat.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Cabane de pêcheur (2×2, au bord de l'eau) — Face ouest** → `building__fishing_hut@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking fishing hut on the shore with drying racks of cod, nets and a small rowing boat.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pavillon de chasse (2×2) — Face principale** → `building__hunting_lodge@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking hunting lodge with antlers over the door and furs drying on a frame.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pavillon de chasse (2×2) — Face est** → `building__hunting_lodge@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking hunting lodge with antlers over the door and furs drying on a frame.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pavillon de chasse (2×2) — Face nord** → `building__hunting_lodge@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking hunting lodge with antlers over the door and furs drying on a frame.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pavillon de chasse (2×2) — Face ouest** → `building__hunting_lodge@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking hunting lodge with antlers over the door and furs drying on a frame.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chèvrerie — Face principale** → `building__goat_farm@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse goat farm: a turf-roofed shed, a wattle fence enclosure with white and brown goats.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chèvrerie — Face est** → `building__goat_farm@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse goat farm: a turf-roofed shed, a wattle fence enclosure with white and brown goats.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chèvrerie — Face nord** → `building__goat_farm@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse goat farm: a turf-roofed shed, a wattle fence enclosure with white and brown goats.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chèvrerie — Face ouest** → `building__goat_farm@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse goat farm: a turf-roofed shed, a wattle fence enclosure with white and brown goats.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Verger d'Idunn — Face principale** → `building__apple_orchard@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse apple orchard of four apple trees heavy with red apples, on lush grass, a wicker basket of apples.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Verger d'Idunn — Face est** → `building__apple_orchard@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse apple orchard of four apple trees heavy with red apples, on lush grass, a wicker basket of apples.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Verger d'Idunn — Face nord** → `building__apple_orchard@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse apple orchard of four apple trees heavy with red apples, on lush grass, a wicker basket of apples.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Verger d'Idunn — Face ouest** → `building__apple_orchard@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse apple orchard of four apple trees heavy with red apples, on lush grass, a wicker basket of apples.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Bûcheron (2×2) — Face principale** → `building__woodcutter@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking woodcutter's camp: small hut, chopping block with an axe, stacked logs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Bûcheron (2×2) — Face est** → `building__woodcutter@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking woodcutter's camp: small hut, chopping block with an axe, stacked logs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Bûcheron (2×2) — Face nord** → `building__woodcutter@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking woodcutter's camp: small hut, chopping block with an axe, stacked logs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Bûcheron (2×2) — Face ouest** → `building__woodcutter@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking woodcutter's camp: small hut, chopping block with an axe, stacked logs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Carrière (2×2) — Face principale** → `building__quarry@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small stone quarry: cut grey stone blocks, wooden crane and tools.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Carrière (2×2) — Face est** → `building__quarry@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small stone quarry: cut grey stone blocks, wooden crane and tools.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Carrière (2×2) — Face nord** → `building__quarry@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small stone quarry: cut grey stone blocks, wooden crane and tools.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Carrière (2×2) — Face ouest** → `building__quarry@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small stone quarry: cut grey stone blocks, wooden crane and tools.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Mine de fer (2×2) — Face principale** → `building__iron_mine@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking iron mine entrance in a rocky mound with timber supports, a cart of reddish ore and a small smelting furnace.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Mine de fer (2×2) — Face est** → `building__iron_mine@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking iron mine entrance in a rocky mound with timber supports, a cart of reddish ore and a small smelting furnace.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Mine de fer (2×2) — Face nord** → `building__iron_mine@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking iron mine entrance in a rocky mound with timber supports, a cart of reddish ore and a small smelting furnace.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Mine de fer (2×2) — Face ouest** → `building__iron_mine@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking iron mine entrance in a rocky mound with timber supports, a cart of reddish ore and a small smelting furnace.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Grenier (3×3) — Face principale** → `building__granary@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a large raised Viking granary on wooden stilts with sacks and barrels of grain in the yard.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Grenier (3×3) — Face est** → `building__granary@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a large raised Viking granary on wooden stilts with sacks and barrels of grain in the yard.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Grenier (3×3) — Face nord** → `building__granary@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a large raised Viking granary on wooden stilts with sacks and barrels of grain in the yard.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Grenier (3×3) — Face ouest** → `building__granary@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a large raised Viking granary on wooden stilts with sacks and barrels of grain in the yard.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Entrepôt (2×2) — Face principale** → `building__storehouse@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking storehouse with an open yard holding piles of logs, stone blocks and iron bars.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Entrepôt (2×2) — Face est** → `building__storehouse@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking storehouse with an open yard holding piles of logs, stone blocks and iron bars.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Entrepôt (2×2) — Face nord** → `building__storehouse@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking storehouse with an open yard holding piles of logs, stone blocks and iron bars.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Entrepôt (2×2) — Face ouest** → `building__storehouse@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking storehouse with an open yard holding piles of logs, stone blocks and iron bars.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Comptoir (2×2, au bord de l'eau) — Face principale** → `building__trading_post@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking trading post on the shore with a wooden pier, crates and a moored knarr merchant ship.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Comptoir (2×2, au bord de l'eau) — Face est** → `building__trading_post@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking trading post on the shore with a wooden pier, crates and a moored knarr merchant ship.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Comptoir (2×2, au bord de l'eau) — Face nord** → `building__trading_post@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking trading post on the shore with a wooden pier, crates and a moored knarr merchant ship.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Comptoir (2×2, au bord de l'eau) — Face ouest** → `building__trading_post@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking trading post on the shore with a wooden pier, crates and a moored knarr merchant ship.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Marché (2×2) — Face principale** → `building__market@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking market place with colourful cloth-covered stalls and baskets of food.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Marché (2×2) — Face est** → `building__market@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking market place with colourful cloth-covered stalls and baskets of food.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Marché (2×2) — Face nord** → `building__market@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking market place with colourful cloth-covered stalls and baskets of food.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Marché (2×2) — Face ouest** → `building__market@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking market place with colourful cloth-covered stalls and baskets of food.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Torg (grande place du marché) — Face principale** → `building__torg@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a large Norse market square: a paved yard surrounded by wooden stalls with red, blue, yellow and green awnings, goods on tables, a tall standing stone in the centre.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Torg (grande place du marché) — Face est** → `building__torg@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a large Norse market square: a paved yard surrounded by wooden stalls with red, blue, yellow and green awnings, goods on tables, a tall standing stone in the centre.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Torg (grande place du marché) — Face nord** → `building__torg@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a large Norse market square: a paved yard surrounded by wooden stalls with red, blue, yellow and green awnings, goods on tables, a tall standing stone in the centre.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Torg (grande place du marché) — Face ouest** → `building__torg@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a large Norse market square: a paved yard surrounded by wooden stalls with red, blue, yellow and green awnings, goods on tables, a tall standing stone in the centre.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Puits (1×1) — Face principale** → `building__well@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small round stone well with a wooden frame and a bucket.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Puits (1×1) — Face est** → `building__well@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small round stone well with a wooden frame and a bucket.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Puits (1×1) — Face nord** → `building__well@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small round stone well with a wooden frame and a bucket.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Puits (1×1) — Face ouest** → `building__well@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small round stone well with a wooden frame and a bucket.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hutte de la guérisseuse (2×2) — Face principale** → `building__healer_hut@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking healer's hut with a herb garden and hanging dried herbs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hutte de la guérisseuse (2×2) — Face est** → `building__healer_hut@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking healer's hut with a herb garden and hanging dried herbs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hutte de la guérisseuse (2×2) — Face nord** → `building__healer_hut@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking healer's hut with a herb garden and hanging dried herbs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hutte de la guérisseuse (2×2) — Face ouest** → `building__healer_hut@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking healer's hut with a herb garden and hanging dried herbs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison du guet (1×1) — Face principale** → `building__watch_house@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Viking watchtower with a bell and a fire brazier, water buckets beside it.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison du guet (1×1) — Face est** → `building__watch_house@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Viking watchtower with a bell and a fire brazier, water buckets beside it.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison du guet (1×1) — Face nord** → `building__watch_house@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Viking watchtower with a bell and a fire brazier, water buckets beside it.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison du guet (1×1) — Face ouest** → `building__watch_house@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Viking watchtower with a bell and a fire brazier, water buckets beside it.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hydromellerie / salle des fêtes (3×3) — Face principale** → `building__mead_hall@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a festive Viking mead hall with carved gables, barrels of mead and banners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hydromellerie / salle des fêtes (3×3) — Face est** → `building__mead_hall@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a festive Viking mead hall with carved gables, barrels of mead and banners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hydromellerie / salle des fêtes (3×3) — Face nord** → `building__mead_hall@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a festive Viking mead hall with carved gables, barrels of mead and banners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Hydromellerie / salle des fêtes (3×3) — Face ouest** → `building__mead_hall@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a festive Viking mead hall with carved gables, barrels of mead and banners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple d'Odin (3×3) — Face principale** → `building__temple_odin@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a dark wooden stave church temple to Odin with three tiers of steep roofs, dragon heads and raven symbols.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple d'Odin (3×3) — Face est** → `building__temple_odin@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a dark wooden stave church temple to Odin with three tiers of steep roofs, dragon heads and raven symbols.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple d'Odin (3×3) — Face nord** → `building__temple_odin@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a dark wooden stave church temple to Odin with three tiers of steep roofs, dragon heads and raven symbols.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple d'Odin (3×3) — Face ouest** → `building__temple_odin@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a dark wooden stave church temple to Odin with three tiers of steep roofs, dragon heads and raven symbols.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Thor (3×3) — Face principale** → `building__temple_thor@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a stave church temple to Thor with steep roofs, dragon heads and a golden hammer symbol.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Thor (3×3) — Face est** → `building__temple_thor@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a stave church temple to Thor with steep roofs, dragon heads and a golden hammer symbol.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Thor (3×3) — Face nord** → `building__temple_thor@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a stave church temple to Thor with steep roofs, dragon heads and a golden hammer symbol.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Thor (3×3) — Face ouest** → `building__temple_thor@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a stave church temple to Thor with steep roofs, dragon heads and a golden hammer symbol.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Freyja (3×3) — Face principale** → `building__temple_freyja@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a stave church temple to Freyja with steep roofs, flower garlands and a golden falcon symbol.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Freyja (3×3) — Face est** → `building__temple_freyja@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a stave church temple to Freyja with steep roofs, flower garlands and a golden falcon symbol.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Freyja (3×3) — Face nord** → `building__temple_freyja@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a stave church temple to Freyja with steep roofs, flower garlands and a golden falcon symbol.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Freyja (3×3) — Face ouest** → `building__temple_freyja@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a stave church temple to Freyja with steep roofs, flower garlands and a golden falcon symbol.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Tyr — Face principale** → `building__temple_tyr@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Tyr, god of war: dark timber, iron-grey shingle roof, a sword and round shield carved above the door, red banners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Tyr — Face est** → `building__temple_tyr@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Tyr, god of war: dark timber, iron-grey shingle roof, a sword and round shield carved above the door, red banners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Tyr — Face nord** → `building__temple_tyr@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Tyr, god of war: dark timber, iron-grey shingle roof, a sword and round shield carved above the door, red banners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Tyr — Face ouest** → `building__temple_tyr@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Tyr, god of war: dark timber, iron-grey shingle roof, a sword and round shield carved above the door, red banners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Njord — Face principale** → `building__temple_njord@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Njord: sea-green timber, ship prows carved on the gables, nets and oars hung by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Njord — Face est** → `building__temple_njord@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Njord: sea-green timber, ship prows carved on the gables, nets and oars hung by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Njord — Face nord** → `building__temple_njord@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Njord: sea-green timber, ship prows carved on the gables, nets and oars hung by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Njord — Face ouest** → `building__temple_njord@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Njord: sea-green timber, ship prows carved on the gables, nets and oars hung by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Frigg — Face principale** → `building__temple_frigg@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Frigg: dark rose-stained timber, spindles and distaffs carved on the door, warm hearth glow.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Frigg — Face est** → `building__temple_frigg@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Frigg: dark rose-stained timber, spindles and distaffs carved on the door, warm hearth glow.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Frigg — Face nord** → `building__temple_frigg@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Frigg: dark rose-stained timber, spindles and distaffs carved on the door, warm hearth glow.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Frigg — Face ouest** → `building__temple_frigg@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Frigg: dark rose-stained timber, spindles and distaffs carved on the door, warm hearth glow.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Heimdall — Face principale** → `building__temple_heimdall@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Heimdall: pale timber, a great golden horn carved above the door, rainbow-painted ridge.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Heimdall — Face est** → `building__temple_heimdall@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Heimdall: pale timber, a great golden horn carved above the door, rainbow-painted ridge.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Heimdall — Face nord** → `building__temple_heimdall@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Heimdall: pale timber, a great golden horn carved above the door, rainbow-painted ridge.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Heimdall — Face ouest** → `building__temple_heimdall@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Heimdall: pale timber, a great golden horn carved above the door, rainbow-painted ridge.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Skadi — Face principale** → `building__temple_skadi@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Skadi: frost-blue timber, bows and skis carved on the walls, snowy roof.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Skadi — Face est** → `building__temple_skadi@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Skadi: frost-blue timber, bows and skis carved on the walls, snowy roof.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Skadi — Face nord** → `building__temple_skadi@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Skadi: frost-blue timber, bows and skis carved on the walls, snowy roof.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Temple de Skadi — Face ouest** → `building__temple_skadi@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse stave temple to Skadi: frost-blue timber, bows and skis carved on the walls, snowy roof.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Jardin (1×1) — Face principale** → `building__garden@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Nordic garden with wildflowers and a white birch tree.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Jardin (1×1) — Face est** → `building__garden@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Nordic garden with wildflowers and a white birch tree.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Jardin (1×1) — Face nord** → `building__garden@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Nordic garden with wildflowers and a white birch tree.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Jardin (1×1) — Face ouest** → `building__garden@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Nordic garden with wildflowers and a white birch tree.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pierre runique (1×1) — Face principale** → `building__runestone@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a tall carved Viking runestone with a red-painted serpent ribbon of runes, on a grassy base.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pierre runique (1×1) — Face est** → `building__runestone@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a tall carved Viking runestone with a red-painted serpent ribbon of runes, on a grassy base.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pierre runique (1×1) — Face nord** → `building__runestone@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a tall carved Viking runestone with a red-painted serpent ribbon of runes, on a grassy base.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pierre runique (1×1) — Face ouest** → `building__runestone@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a tall carved Viking runestone with a red-painted serpent ribbon of runes, on a grassy base.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle du roi (3×3, unique) — Face principale** → `building__royal_hall@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: the king's great hall: the grandest Viking longhouse, gilded dragon-head gables, royal blue banner, carved pillars.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle du roi (3×3, unique) — Face est** → `building__royal_hall@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: the king's great hall: the grandest Viking longhouse, gilded dragon-head gables, royal blue banner, carved pillars.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle du roi (3×3, unique) — Face nord** → `building__royal_hall@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: the king's great hall: the grandest Viking longhouse, gilded dragon-head gables, royal blue banner, carved pillars.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle du roi (3×3, unique) — Face ouest** → `building__royal_hall@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: the king's great hall: the grandest Viking longhouse, gilded dragon-head gables, royal blue banner, carved pillars.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison du collecteur (2×2) — Face principale** → `building__tax_office@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking tax collector's house with an iron-bound chest of silver coins by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison du collecteur (2×2) — Face est** → `building__tax_office@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking tax collector's house with an iron-bound chest of silver coins by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison du collecteur (2×2) — Face nord** → `building__tax_office@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking tax collector's house with an iron-bound chest of silver coins by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Maison du collecteur (2×2) — Face ouest** → `building__tax_office@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking tax collector's house with an iron-bound chest of silver coins by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Poste de garde (1×1) — Face principale** → `building__guard_post@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a tall wooden Viking watchtower with a red pennant.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Poste de garde (1×1) — Face est** → `building__guard_post@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a tall wooden Viking watchtower with a red pennant.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Poste de garde (1×1) — Face nord** → `building__guard_post@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a tall wooden Viking watchtower with a red pennant.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Poste de garde (1×1) — Face ouest** → `building__guard_post@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a tall wooden Viking watchtower with a red pennant.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle des guerriers (3×3) — Face principale** → `building__warrior_hall@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking warriors' hall with painted round shields along the walls and weapon racks.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle des guerriers (3×3) — Face est** → `building__warrior_hall@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking warriors' hall with painted round shields along the walls and weapon racks.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle des guerriers (3×3) — Face nord** → `building__warrior_hall@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking warriors' hall with painted round shields along the walls and weapon racks.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle des guerriers (3×3) — Face ouest** → `building__warrior_hall@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking warriors' hall with painted round shields along the walls and weapon racks.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Bergerie — Face principale** → `building__sheepfold@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse sheepfold: wooden fenced paddock with fluffy white sheep and a small thatched shelter.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Bergerie — Face est** → `building__sheepfold@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse sheepfold: wooden fenced paddock with fluffy white sheep and a small thatched shelter.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Bergerie — Face nord** → `building__sheepfold@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse sheepfold: wooden fenced paddock with fluffy white sheep and a small thatched shelter.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Bergerie — Face ouest** → `building__sheepfold@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse sheepfold: wooden fenced paddock with fluffy white sheep and a small thatched shelter.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Rucher — Face principale** → `building__apiary@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse apiary: four woven straw beehives (skeps) on a flowery meadow patch.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Rucher — Face est** → `building__apiary@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse apiary: four woven straw beehives (skeps) on a flowery meadow patch.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Rucher — Face nord** → `building__apiary@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse apiary: four woven straw beehives (skeps) on a flowery meadow patch.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Rucher — Face ouest** → `building__apiary@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse apiary: four woven straw beehives (skeps) on a flowery meadow patch.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chasseur de phoques — Face principale** → `building__sealer@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a seal hunter's shore hut: small turf-roofed hut, an iron cauldron rendering blubber with steam, oil barrels.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chasseur de phoques — Face est** → `building__sealer@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a seal hunter's shore hut: small turf-roofed hut, an iron cauldron rendering blubber with steam, oil barrels.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chasseur de phoques — Face nord** → `building__sealer@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a seal hunter's shore hut: small turf-roofed hut, an iron cauldron rendering blubber with steam, oil barrels.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chasseur de phoques — Face ouest** → `building__sealer@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a seal hunter's shore hut: small turf-roofed hut, an iron cauldron rendering blubber with steam, oil barrels.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Brasserie d'hydromel — Face principale** → `building__mead_brewery@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse mead brewery: timber longhouse with thatched roof and a row of oak barrels with golden tops in front.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Brasserie d'hydromel — Face est** → `building__mead_brewery@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse mead brewery: timber longhouse with thatched roof and a row of oak barrels with golden tops in front.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Brasserie d'hydromel — Face nord** → `building__mead_brewery@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse mead brewery: timber longhouse with thatched roof and a row of oak barrels with golden tops in front.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Brasserie d'hydromel — Face ouest** → `building__mead_brewery@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse mead brewery: timber longhouse with thatched roof and a row of oak barrels with golden tops in front.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Forge — Face principale** → `building__smithy@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse smithy: low stone workshop with dark slate roof, a chimney, a glowing forge and an anvil in front.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Forge — Face est** → `building__smithy@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse smithy: low stone workshop with dark slate roof, a chimney, a glowing forge and an anvil in front.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Forge — Face nord** → `building__smithy@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse smithy: low stone workshop with dark slate roof, a chimney, a glowing forge and an anvil in front.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Forge — Face ouest** → `building__smithy@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse smithy: low stone workshop with dark slate roof, a chimney, a glowing forge and an anvil in front.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sauna — Face principale** → `building__sauna@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Nordic log sauna with turf roof, a stone chimney releasing steam and a wooden tub of cold water.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sauna — Face est** → `building__sauna@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Nordic log sauna with turf roof, a stone chimney releasing steam and a wooden tub of cold water.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sauna — Face nord** → `building__sauna@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Nordic log sauna with turf roof, a stone chimney releasing steam and a wooden tub of cold water.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sauna — Face ouest** → `building__sauna@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Nordic log sauna with turf roof, a stone chimney releasing steam and a wooden tub of cold water.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle des sagas — Face principale** → `building__skald_hall@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse saga house: carved timber hall with green turf roof, a campfire and wooden benches in front where tales are told.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle des sagas — Face est** → `building__skald_hall@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse saga house: carved timber hall with green turf roof, a campfire and wooden benches in front where tales are told.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle des sagas — Face nord** → `building__skald_hall@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse saga house: carved timber hall with green turf roof, a campfire and wooden benches in front where tales are told.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle des sagas — Face ouest** → `building__skald_hall@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse saga house: carved timber hall with green turf roof, a campfire and wooden benches in front where tales are told.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**École des skaldes — Face principale** → `building__skald_school@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse school of skalds: a thatched timber hall with an open porch where young poets practise with a wooden harp and a bronze lur horn.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**École des skaldes — Face est** → `building__skald_school@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse school of skalds: a thatched timber hall with an open porch where young poets practise with a wooden harp and a bronze lur horn.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**École des skaldes — Face nord** → `building__skald_school@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse school of skalds: a thatched timber hall with an open porch where young poets practise with a wooden harp and a bronze lur horn.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**École des skaldes — Face ouest** → `building__skald_school@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small Norse school of skalds: a thatched timber hall with an open porch where young poets practise with a wooden harp and a bronze lur horn.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**École des runes — Face principale** → `building__rune_school@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse rune school: a turf-roofed timber house with small practice runestones in front and a carver at work.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**École des runes — Face est** → `building__rune_school@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse rune school: a turf-roofed timber house with small practice runestones in front and a carver at work.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**École des runes — Face nord** → `building__rune_school@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse rune school: a turf-roofed timber house with small practice runestones in front and a carver at work.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**École des runes — Face ouest** → `building__rune_school@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse rune school: a turf-roofed timber house with small practice runestones in front and a carver at work.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pierre du Thing — Face principale** → `building__thing_stone@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse Thing assembly site: a ring of standing stones on a grassy mound around a tall law stone, with a red banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pierre du Thing — Face est** → `building__thing_stone@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse Thing assembly site: a ring of standing stones on a grassy mound around a tall law stone, with a red banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pierre du Thing — Face nord** → `building__thing_stone@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse Thing assembly site: a ring of standing stones on a grassy mound around a tall law stone, with a red banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Pierre du Thing — Face ouest** → `building__thing_stone@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse Thing assembly site: a ring of standing stones on a grassy mound around a tall law stone, with a red banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Cour d'entraînement — Face principale** → `building__training_yard@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse training yard: a small thatched hut, wooden training posts, an archery target and a sand patch for wrestling.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Cour d'entraînement — Face est** → `building__training_yard@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse training yard: a small thatched hut, wooden training posts, an archery target and a sand patch for wrestling.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Cour d'entraînement — Face nord** → `building__training_yard@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse training yard: a small thatched hut, wooden training posts, an archery target and a sand patch for wrestling.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Cour d'entraînement — Face ouest** → `building__training_yard@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse training yard: a small thatched hut, wooden training posts, an archery target and a sand patch for wrestling.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Champ des jeux — Face principale** → `building__games_field@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse games field: a sand wrestling ring surrounded by a low wooden fence, a timber grandstand and a red banner on a tall pole.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Champ des jeux — Face est** → `building__games_field@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse games field: a sand wrestling ring surrounded by a low wooden fence, a timber grandstand and a red banner on a tall pole.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Champ des jeux — Face nord** → `building__games_field@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse games field: a sand wrestling ring surrounded by a low wooden fence, a timber grandstand and a red banner on a tall pole.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Champ des jeux — Face ouest** → `building__games_field@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse games field: a sand wrestling ring surrounded by a low wooden fence, a timber grandstand and a red banner on a tall pole.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire d'Odin — Face principale** → `building__sanctuary_odin@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Odin: a huge three-tiered stave church of dark timber with dragon-head gables, a tall spire topped by a raven, a stone forecourt with a spear-bearing idol and fire braziers at the corners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire d'Odin — Face est** → `building__sanctuary_odin@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Odin: a huge three-tiered stave church of dark timber with dragon-head gables, a tall spire topped by a raven, a stone forecourt with a spear-bearing idol and fire braziers at the corners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire d'Odin — Face nord** → `building__sanctuary_odin@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Odin: a huge three-tiered stave church of dark timber with dragon-head gables, a tall spire topped by a raven, a stone forecourt with a spear-bearing idol and fire braziers at the corners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire d'Odin — Face ouest** → `building__sanctuary_odin@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Odin: a huge three-tiered stave church of dark timber with dragon-head gables, a tall spire topped by a raven, a stone forecourt with a spear-bearing idol and fire braziers at the corners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Thor — Face principale** → `building__sanctuary_thor@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Thor: a huge three-tiered stave church of dark timber, golden hammer emblem on the spire, stone forecourt with a great iron hammer statue and fire braziers at the corners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Thor — Face est** → `building__sanctuary_thor@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Thor: a huge three-tiered stave church of dark timber, golden hammer emblem on the spire, stone forecourt with a great iron hammer statue and fire braziers at the corners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Thor — Face nord** → `building__sanctuary_thor@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Thor: a huge three-tiered stave church of dark timber, golden hammer emblem on the spire, stone forecourt with a great iron hammer statue and fire braziers at the corners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Thor — Face ouest** → `building__sanctuary_thor@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Thor: a huge three-tiered stave church of dark timber, golden hammer emblem on the spire, stone forecourt with a great iron hammer statue and fire braziers at the corners.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Freyja — Face principale** → `building__sanctuary_freyja@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Freyja: a huge three-tiered stave church with green-tinted shingle roofs, flower garden and golden falcon emblem, a stone forecourt with a statue of the goddess with two cats and fire braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Freyja — Face est** → `building__sanctuary_freyja@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Freyja: a huge three-tiered stave church with green-tinted shingle roofs, flower garden and golden falcon emblem, a stone forecourt with a statue of the goddess with two cats and fire braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Freyja — Face nord** → `building__sanctuary_freyja@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Freyja: a huge three-tiered stave church with green-tinted shingle roofs, flower garden and golden falcon emblem, a stone forecourt with a statue of the goddess with two cats and fire braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Freyja — Face ouest** → `building__sanctuary_freyja@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Freyja: a huge three-tiered stave church with green-tinted shingle roofs, flower garden and golden falcon emblem, a stone forecourt with a statue of the goddess with two cats and fire braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Tyr — Face principale** → `building__sanctuary_tyr@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Tyr: a huge tiered stave church of dark timber with iron-grey roofs, a giant sword monument in a stone forecourt, red war banners and fire braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Tyr — Face est** → `building__sanctuary_tyr@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Tyr: a huge tiered stave church of dark timber with iron-grey roofs, a giant sword monument in a stone forecourt, red war banners and fire braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Tyr — Face nord** → `building__sanctuary_tyr@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Tyr: a huge tiered stave church of dark timber with iron-grey roofs, a giant sword monument in a stone forecourt, red war banners and fire braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Tyr — Face ouest** → `building__sanctuary_tyr@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Tyr: a huge tiered stave church of dark timber with iron-grey roofs, a giant sword monument in a stone forecourt, red war banners and fire braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Njord — Face principale** → `building__sanctuary_njord@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Njord: a huge tiered stave church, sea-green timber, ship prows carved on the gables, nets and oars hung by the door, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Njord — Face est** → `building__sanctuary_njord@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Njord: a huge tiered stave church, sea-green timber, ship prows carved on the gables, nets and oars hung by the door, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Njord — Face nord** → `building__sanctuary_njord@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Njord: a huge tiered stave church, sea-green timber, ship prows carved on the gables, nets and oars hung by the door, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Njord — Face ouest** → `building__sanctuary_njord@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Njord: a huge tiered stave church, sea-green timber, ship prows carved on the gables, nets and oars hung by the door, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Frigg — Face principale** → `building__sanctuary_frigg@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Frigg: a huge tiered stave church, dark rose-stained timber, spindles and distaffs carved on the door, warm hearth glow, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Frigg — Face est** → `building__sanctuary_frigg@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Frigg: a huge tiered stave church, dark rose-stained timber, spindles and distaffs carved on the door, warm hearth glow, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Frigg — Face nord** → `building__sanctuary_frigg@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Frigg: a huge tiered stave church, dark rose-stained timber, spindles and distaffs carved on the door, warm hearth glow, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Frigg — Face ouest** → `building__sanctuary_frigg@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Frigg: a huge tiered stave church, dark rose-stained timber, spindles and distaffs carved on the door, warm hearth glow, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Heimdall — Face principale** → `building__sanctuary_heimdall@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Heimdall: a huge tiered stave church, pale timber, a great golden horn carved above the door, rainbow-painted ridge, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Heimdall — Face est** → `building__sanctuary_heimdall@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Heimdall: a huge tiered stave church, pale timber, a great golden horn carved above the door, rainbow-painted ridge, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Heimdall — Face nord** → `building__sanctuary_heimdall@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Heimdall: a huge tiered stave church, pale timber, a great golden horn carved above the door, rainbow-painted ridge, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Heimdall — Face ouest** → `building__sanctuary_heimdall@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Heimdall: a huge tiered stave church, pale timber, a great golden horn carved above the door, rainbow-painted ridge, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Skadi — Face principale** → `building__sanctuary_skadi@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Skadi: a huge tiered stave church, frost-blue timber, bows and skis carved on the walls, snowy roof, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Skadi — Face est** → `building__sanctuary_skadi@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Skadi: a huge tiered stave church, frost-blue timber, bows and skis carved on the walls, snowy roof, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Skadi — Face nord** → `building__sanctuary_skadi@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Skadi: a huge tiered stave church, frost-blue timber, bows and skis carved on the walls, snowy roof, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Sanctuaire de Skadi — Face ouest** → `building__sanctuary_skadi@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a grand Norse sanctuary of Skadi: a huge tiered stave church, frost-blue timber, bows and skis carved on the walls, snowy roof, a stone forecourt with braziers.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 4×4 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Sigurd — Face principale** → `building__hall_sigurd@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Sigurd the dragon slayer: a large carved timber longhouse, a red banner with a golden dragon on a tall pole, a dragon skull trophy by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Sigurd — Face est** → `building__hall_sigurd@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Sigurd the dragon slayer: a large carved timber longhouse, a red banner with a golden dragon on a tall pole, a dragon skull trophy by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Sigurd — Face nord** → `building__hall_sigurd@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Sigurd the dragon slayer: a large carved timber longhouse, a red banner with a golden dragon on a tall pole, a dragon skull trophy by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Sigurd — Face ouest** → `building__hall_sigurd@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Sigurd the dragon slayer: a large carved timber longhouse, a red banner with a golden dragon on a tall pole, a dragon skull trophy by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Brynhild — Face principale** → `building__hall_brynhild@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Brynhild the valkyrie: a pale timber longhouse with white wing carvings on the gables, a light blue banner, shields and spears by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Brynhild — Face est** → `building__hall_brynhild@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Brynhild the valkyrie: a pale timber longhouse with white wing carvings on the gables, a light blue banner, shields and spears by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Brynhild — Face nord** → `building__hall_brynhild@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Brynhild the valkyrie: a pale timber longhouse with white wing carvings on the gables, a light blue banner, shields and spears by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Brynhild — Face ouest** → `building__hall_brynhild@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Brynhild the valkyrie: a pale timber longhouse with white wing carvings on the gables, a light blue banner, shields and spears by the door.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Beowulf — Face principale** → `building__hall_beowulf@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Beowulf the monster slayer: a sturdy timber mead-hall with green turf roof, a huge monster claw hung above the door, silver banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Beowulf — Face est** → `building__hall_beowulf@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Beowulf the monster slayer: a sturdy timber mead-hall with green turf roof, a huge monster claw hung above the door, silver banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Beowulf — Face nord** → `building__hall_beowulf@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Beowulf the monster slayer: a sturdy timber mead-hall with green turf roof, a huge monster claw hung above the door, silver banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Beowulf — Face ouest** → `building__hall_beowulf@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Beowulf the monster slayer: a sturdy timber mead-hall with green turf roof, a huge monster claw hung above the door, silver banner.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Ragnar — Face principale** → `building__hall_ragnar@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Ragnar the sea king: a timber longhouse with a dragon-prow ornament, a blue banner with a raven, oars and round shields along the wall.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Ragnar — Face est** → `building__hall_ragnar@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Ragnar the sea king: a timber longhouse with a dragon-prow ornament, a blue banner with a raven, oars and round shields along the wall.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Ragnar — Face nord** → `building__hall_ragnar@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Ragnar the sea king: a timber longhouse with a dragon-prow ornament, a blue banner with a raven, oars and round shields along the wall.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Halle de Ragnar — Face ouest** → `building__hall_ragnar@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse hero's hall for Ragnar the sea king: a timber longhouse with a dragon-prow ornament, a blue banner with a raven, oars and round shields along the wall.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chantier naval — Face principale** → `building__shipyard@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking shipyard on the shore: a wooden slipway with a longship under construction (dragon prow, striped red sail), a small turf-roofed shed, stacked logs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chantier naval — Face est** → `building__shipyard@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking shipyard on the shore: a wooden slipway with a longship under construction (dragon prow, striped red sail), a small turf-roofed shed, stacked logs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chantier naval — Face nord** → `building__shipyard@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking shipyard on the shore: a wooden slipway with a longship under construction (dragon prow, striped red sail), a small turf-roofed shed, stacked logs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Chantier naval — Face ouest** → `building__shipyard@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Viking shipyard on the shore: a wooden slipway with a longship under construction (dragon prow, striped red sail), a small turf-roofed shed, stacked logs.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 3×3 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Palissade — Face principale** → `building__palisade@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: one segment of a Norse wooden palisade: a row of sharpened vertical log stakes bound with rope, on a small earth bank.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Palissade — Face est** → `building__palisade@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: one segment of a Norse wooden palisade: a row of sharpened vertical log stakes bound with rope, on a small earth bank.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Palissade — Face nord** → `building__palisade@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: one segment of a Norse wooden palisade: a row of sharpened vertical log stakes bound with rope, on a small earth bank.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Palissade — Face ouest** → `building__palisade@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: one segment of a Norse wooden palisade: a row of sharpened vertical log stakes bound with rope, on a small earth bank.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Mur de pierre — Face principale** → `building__stone_wall@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: one segment of a dry-stone Norse rampart wall with simple crenellations, grey fieldstones and moss.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Mur de pierre — Face est** → `building__stone_wall@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: one segment of a dry-stone Norse rampart wall with simple crenellations, grey fieldstones and moss.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Mur de pierre — Face nord** → `building__stone_wall@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: one segment of a dry-stone Norse rampart wall with simple crenellations, grey fieldstones and moss.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Mur de pierre — Face ouest** → `building__stone_wall@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: one segment of a dry-stone Norse rampart wall with simple crenellations, grey fieldstones and moss.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Porte fortifiée — Face principale** → `building__wall_gate@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small fortified Norse gate: two stone pillars, a heavy timber lintel carved with knotwork, open oak doors, a dirt path through.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Porte fortifiée — Face est** → `building__wall_gate@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small fortified Norse gate: two stone pillars, a heavy timber lintel carved with knotwork, open oak doors, a dirt path through.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Porte fortifiée — Face nord** → `building__wall_gate@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small fortified Norse gate: two stone pillars, a heavy timber lintel carved with knotwork, open oak doors, a dirt path through.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Porte fortifiée — Face ouest** → `building__wall_gate@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a small fortified Norse gate: two stone pillars, a heavy timber lintel carved with knotwork, open oak doors, a dirt path through.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 1×1 tile and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Tour de guet — Face principale** → `building__watch_tower@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse watch tower: square stone base, timber lookout platform with railings, steep shingled pyramid roof, a horn hanging, an archer on watch.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Its main entrance faces the lower-right of the image.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Tour de guet — Face est** → `building__watch_tower@east@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse watch tower: square stone base, timber lookout platform with railings, steep shingled pyramid roof, a horn hanging, an archer on watch.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Tour de guet — Face nord** → `building__watch_tower@north@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse watch tower: square stone base, timber lookout platform with railings, steep shingled pyramid roof, a horn hanging, an archer on watch.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

**Tour de guet — Face ouest** → `building__watch_tower@west@winter.png`

```text
Hand-painted isometric game art for a Viking city-building game: a Norse watch tower: square stone base, timber lookout platform with railings, steep shingled pyramid roof, a horn hanging, an archer on watch.
True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall. The footprint covers 2×2 tiles and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.
Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.
Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.
Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.
No text, no letters, no logos, no frame, no UI, no watermark.
Square image, 1024×1024.
```

