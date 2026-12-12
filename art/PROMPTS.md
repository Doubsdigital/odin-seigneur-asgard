# Prompts pour les images d'Odin

Fichier généré par `pnpm sprites --prompts` à partir de `art/catalog.json`.

## 1. Prompt maître

Collez-le **une fois au début de la conversation** avec GPT ou Gemini, puis demandez les images une par une avec les prompts de la section 2.

```text
You are creating game art for "Odin: Lord of Asgard", an isometric Viking city-building strategy game in the spirit of the classic 2000s isometric city builders.

STRICT RULES FOR EVERY IMAGE:
- Projection: true 2:1 isometric (dimetric) view, camera from the south. The ground footprint of the object is a diamond exactly twice as wide as it is tall.
- The footprint diamond spans the FULL WIDTH of the image: its left and right corners touch the left and right edges. The object rises above it; leave empty space only at the top.
- Fully transparent background (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
- One single object, centred, entirely visible, nothing cropped.
- Style: detailed hand-painted digital painting, rich but natural Nordic colours (weathered wood, turf, grey stone, red and ochre accents), slightly stylised, readable at small size.
- Lighting: warm sun from the upper-left; soft shadow falling to the lower-right, only on the footprint.
- Scale: a person would be about one third of a tile wide.
- No text, no letters, no logos, no frame, no UI, no watermark.
- Same style, angle and lighting for every image of the series.
```

## 2. Une image par prompt

Enregistrez chaque image sous le **nom indiqué** dans `art/inbox/`, puis lancez `pnpm sprites`.

### Sols

**Sol d'herbe (tuile)** → `terrain__grass.png`

```text
Isometric game asset (follow the series rules). a single flat isometric ground tile of short northern meadow grass with a few tiny wildflowers, seamless edges. A perfectly flat 2:1 diamond tile that fills the full image width, transparent outside the diamond, no height, no objects. Square image, 1024x1024.
```

Variantes (facultatif) : même prompt avec « another variation », enregistrées `terrain__grass.2.png`, `terrain__grass.3.png`…

Hiver (facultatif) → `terrain__grass@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Sable du rivage (tuile)** → `terrain__sand.png`

```text
Isometric game asset (follow the series rules). a single flat isometric ground tile of pale shore sand and pebbles, seamless edges. A perfectly flat 2:1 diamond tile that fills the full image width, transparent outside the diamond, no height, no objects. Square image, 1024x1024.
```

Hiver (facultatif) → `terrain__sand@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Eau du fjord (tuile)** → `terrain__water.png`

```text
Isometric game asset (follow the series rules). a single flat isometric tile of deep blue-green fjord water with subtle ripples, seamless edges. A perfectly flat 2:1 diamond tile that fills the full image width, transparent outside the diamond, no height, no objects. Square image, 1024x1024.
```

Variantes (facultatif) : même prompt avec « another variation », enregistrées `terrain__water.2.png`, `terrain__water.3.png`…

Hiver (facultatif) → `terrain__water@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Sol de forêt sous les arbres (tuile)** → `terrain__forest.png`

```text
Isometric game asset (follow the series rules). a single flat isometric ground tile of dark forest floor with moss and pine needles, seamless edges. A perfectly flat 2:1 diamond tile that fills the full image width, transparent outside the diamond, no height, no objects. Square image, 1024x1024.
```

Hiver (facultatif) → `terrain__forest@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Sol rocheux (tuile)** → `terrain__rock.png`

```text
Isometric game asset (follow the series rules). a single flat isometric ground tile of grey rocky ground with lichen, seamless edges. A perfectly flat 2:1 diamond tile that fills the full image width, transparent outside the diamond, no height, no objects. Square image, 1024x1024.
```

Hiver (facultatif) → `terrain__rock@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Pré fertile (tuile)** → `terrain__meadow.png`

```text
Isometric game asset (follow the series rules). a single flat isometric ground tile of lush fertile green meadow with clover and many small wildflowers, seamless edges. A perfectly flat 2:1 diamond tile that fills the full image width, transparent outside the diamond, no height, no objects. Square image, 1024x1024.
```

Variantes (facultatif) : même prompt avec « another variation », enregistrées `terrain__meadow.2.png`, `terrain__meadow.3.png`…

Hiver (facultatif) → `terrain__meadow@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

### Décor

**Sapin (une ou deux par tuile)** → `decor__tree.png`

```text
Isometric game asset (follow the series rules). Footprint: 1x1 tile. Subject: one or two tall Nordic spruce trees standing on a small patch of forest floor. Square image, 1024x1024, transparent background.
```

Variantes (facultatif) : même prompt avec « another variation », enregistrées `decor__tree.2.png`, `decor__tree.3.png`…

Hiver (facultatif) → `decor__tree@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Souche d'arbre abattu** → `decor__stump.png`

```text
Isometric game asset (follow the series rules). Footprint: 1x1 tile. Subject: a freshly cut tree stump with wood chips and a small sapling regrowing. Square image, 1024x1024, transparent background.
```

Hiver (facultatif) → `decor__stump@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Gros rocher** → `decor__rock.png`

```text
Isometric game asset (follow the series rules). Footprint: 1x1 tile. Subject: a large grey granite boulder with moss and lichen, minable. Square image, 1024x1024, transparent background.
```

Variantes (facultatif) : même prompt avec « another variation », enregistrées `decor__rock.2.png`, `decor__rock.3.png`…

Hiver (facultatif) → `decor__rock@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Montagne (pic)** → `decor__mountain.png`

```text
Isometric game asset (follow the series rules). Footprint: 1x1 tile. Subject: a steep rocky Nordic mountain peak with grey granite cliffs, scree at its foot and a snow cap, standing on one tile. Square image, 1024x1024, transparent background.
```

Variantes (facultatif) : même prompt avec « another variation », enregistrées `decor__mountain.2.png`, `decor__mountain.3.png`…

Hiver (facultatif) → `decor__mountain@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Volcan** → `decor__volcano.png`

```text
Isometric game asset (follow the series rules). Footprint: 2x2 tiles. Subject: an Icelandic volcano: a dark basalt cone with a glowing orange crater, lava streaks and a column of grey smoke. Square image, 1024x1024, transparent background.
```

Hiver (facultatif) → `decor__volcano@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Bosquet de bouleaux** → `decor__birch.png`

```text
Isometric game asset (follow the series rules). Footprint: 1x1 tile. Subject: a small grove of two Nordic birch trees with white spotted trunks and light green leaves. Square image, 1024x1024, transparent background.
```

Variantes (facultatif) : même prompt avec « another variation », enregistrées `decor__birch.2.png`, `decor__birch.3.png`…

Hiver (facultatif) → `decor__birch@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

### Maisons

**Parcelle vide en attente de colons** → `house__empty.png`

```text
Isometric game asset (follow the series rules). Footprint: 2x2 tiles. Subject: an empty 2x2 building plot marked with wooden stakes and a rope, a small pile of logs. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `house__empty@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `house__empty@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `house__empty@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `house__empty@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Hutte (niveau 1)** → `house__level-0.png`

```text
Isometric game asset (follow the series rules). Footprint: 2x2 tiles. Subject: a tiny poor Viking peasant hut with a sagging thatched roof and wattle walls. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `house__level-0@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `house__level-0@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `house__level-0@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `house__level-0@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Chaumière (niveau 2)** → `house__level-1.png`

```text
Isometric game asset (follow the series rules). Footprint: 2x2 tiles. Subject: a small Viking cottage with timber walls and a neat thatched roof, a water bucket by the door. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `house__level-1@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `house__level-1@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `house__level-1@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `house__level-1@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Maison longue (niveau 3)** → `house__level-2.png`

```text
Isometric game asset (follow the series rules). Footprint: 2x2 tiles. Subject: a Viking longhouse with dark timber walls and a green turf roof. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `house__level-2@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `house__level-2@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `house__level-2@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `house__level-2@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Maison de rondins (niveau 4)** → `house__level-3.png`

```text
Isometric game asset (follow the series rules). Footprint: 2x2 tiles. Subject: a sturdy Viking log house with a turf roof and a stone chimney, firewood stacked outside. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `house__level-3@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `house__level-3@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `house__level-3@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `house__level-3@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Halle (niveau 5)** → `house__level-4.png`

```text
Isometric game asset (follow the series rules). Footprint: 2x2 tiles. Subject: a large Viking family hall with carved door posts, turf roof and a small side shed. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `house__level-4@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `house__level-4@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `house__level-4@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `house__level-4@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Grande halle (niveau 6)** → `house__level-5.png`

```text
Isometric game asset (follow the series rules). Footprint: 2x2 tiles. Subject: a rich Viking great hall with carved dragon gables, gilded ornaments and a shingle roof. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `house__level-5@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `house__level-5@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `house__level-5@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `house__level-5@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Demeure de jarl (niveau 7)** → `house__level-6.png`

```text
Isometric game asset (follow the series rules). Footprint: 2x2 tiles. Subject: a lavish jarl's manor: big carved hall with red-painted shingle roof, small palisade and a golden banner. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `house__level-6@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `house__level-6@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `house__level-6@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `house__level-6@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Domaine de notable (niveau 1)** → `house__level-7.png`

```text
Isometric game asset (follow the series rules). Footprint: 3x3 tiles. Subject: a prosperous Norse noble farmstead on a 3x3 plot: a long turf-roofed hall, a small thatched barn and a low wooden fence around a green yard. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `house__level-7@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `house__level-7@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `house__level-7@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `house__level-7@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Grand domaine (niveau 2)** → `house__level-8.png`

```text
Isometric game asset (follow the series rules). Footprint: 3x3 tiles. Subject: a rich Norse estate on a 3x3 plot: tall carved hall with red shingle roof and golden dragon finials, a side house, fenced green yard. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `house__level-8@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `house__level-8@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `house__level-8@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `house__level-8@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Hof de jarl (niveau 3)** → `house__level-9.png`

```text
Isometric game asset (follow the series rules). Footprint: 3x3 tiles. Subject: a magnificent Norse jarl's hof on a 3x3 plot: grand carved hall with red shingle roof, golden dragon heads on both gables, a side hall, palisade and a tall golden banner. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `house__level-9@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `house__level-9@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `house__level-9@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `house__level-9@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

### Bâtiments

**Domaine de notable vide (parcelle)** → `building__manor.png`

```text
Isometric game asset (follow the series rules). Footprint: 3x3 tiles. Subject: an empty fenced 3x3 noble plot with a cleared green yard, a few stacked timbers and a wooden gate, ready for building. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__manor@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__manor@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__manor@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__manor@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Chemin de terre (tuile)** → `building__road.png`

```text
Isometric game asset (follow the series rules). a single flat isometric tile of packed dirt road with cart ruts, seamless edges on all four sides. A perfectly flat 2:1 diamond tile that fills the full image width, transparent outside the diamond, no height, no objects. Square image, 1024x1024.
```

Hiver (facultatif) → `building__road@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Ferme d'orge (3×3)** → `building__barley_farm.png`

```text
Isometric game asset (follow the series rules). Footprint: 3x3 tiles. Subject: a Viking barley farm: small farmhouse in one corner and furrowed barley fields covering the rest of the plot. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__barley_farm@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__barley_farm@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__barley_farm@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__barley_farm@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Cabane de pêcheur (2×2, au bord de l'eau)** → `building__fishing_hut.png`

```text
Isometric game asset (follow the series rules). Footprint: 2x2 tiles. Subject: a Viking fishing hut on the shore with drying racks of cod, nets and a small rowing boat. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__fishing_hut@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__fishing_hut@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__fishing_hut@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__fishing_hut@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Pavillon de chasse (2×2)** → `building__hunting_lodge.png`

```text
Isometric game asset (follow the series rules). Footprint: 2x2 tiles. Subject: a Viking hunting lodge with antlers over the door and furs drying on a frame. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__hunting_lodge@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__hunting_lodge@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__hunting_lodge@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__hunting_lodge@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Bûcheron (2×2)** → `building__woodcutter.png`

```text
Isometric game asset (follow the series rules). Footprint: 2x2 tiles. Subject: a Viking woodcutter's camp: small hut, chopping block with an axe, stacked logs. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__woodcutter@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__woodcutter@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__woodcutter@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__woodcutter@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Carrière (2×2)** → `building__quarry.png`

```text
Isometric game asset (follow the series rules). Footprint: 2x2 tiles. Subject: a small stone quarry: cut grey stone blocks, wooden crane and tools. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__quarry@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__quarry@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__quarry@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__quarry@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Mine de fer (2×2)** → `building__iron_mine.png`

```text
Isometric game asset (follow the series rules). Footprint: 2x2 tiles. Subject: a Viking iron mine entrance in a rocky mound with timber supports, a cart of reddish ore and a small smelting furnace. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__iron_mine@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__iron_mine@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__iron_mine@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__iron_mine@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Grenier (3×3)** → `building__granary.png`

```text
Isometric game asset (follow the series rules). Footprint: 3x3 tiles. Subject: a large raised Viking granary on wooden stilts with sacks and barrels of grain in the yard. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__granary@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__granary@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__granary@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__granary@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Entrepôt (2×2)** → `building__storehouse.png`

```text
Isometric game asset (follow the series rules). Footprint: 2x2 tiles. Subject: a Viking storehouse with an open yard holding piles of logs, stone blocks and iron bars. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__storehouse@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__storehouse@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__storehouse@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__storehouse@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Comptoir (2×2, au bord de l'eau)** → `building__trading_post.png`

```text
Isometric game asset (follow the series rules). Footprint: 2x2 tiles. Subject: a Viking trading post on the shore with a wooden pier, crates and a moored knarr merchant ship. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__trading_post@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__trading_post@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__trading_post@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__trading_post@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Marché (2×2)** → `building__market.png`

```text
Isometric game asset (follow the series rules). Footprint: 2x2 tiles. Subject: a Viking market place with colourful cloth-covered stalls and baskets of food. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__market@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__market@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__market@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__market@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Puits (1×1)** → `building__well.png`

```text
Isometric game asset (follow the series rules). Footprint: 1x1 tile. Subject: a small round stone well with a wooden frame and a bucket. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__well@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__well@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__well@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__well@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Hutte de la guérisseuse (2×2)** → `building__healer_hut.png`

```text
Isometric game asset (follow the series rules). Footprint: 2x2 tiles. Subject: a Viking healer's hut with a herb garden and hanging dried herbs. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__healer_hut@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__healer_hut@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__healer_hut@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__healer_hut@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Maison du guet (1×1)** → `building__watch_house.png`

```text
Isometric game asset (follow the series rules). Footprint: 1x1 tile. Subject: a small Viking watchtower with a bell and a fire brazier, water buckets beside it. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__watch_house@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__watch_house@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__watch_house@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__watch_house@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Hydromellerie / salle des fêtes (3×3)** → `building__mead_hall.png`

```text
Isometric game asset (follow the series rules). Footprint: 3x3 tiles. Subject: a festive Viking mead hall with carved gables, barrels of mead and banners. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__mead_hall@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__mead_hall@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__mead_hall@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__mead_hall@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Temple d'Odin (3×3)** → `building__temple_odin.png`

```text
Isometric game asset (follow the series rules). Footprint: 3x3 tiles. Subject: a dark wooden stave church temple to Odin with three tiers of steep roofs, dragon heads and raven symbols. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__temple_odin@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__temple_odin@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__temple_odin@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__temple_odin@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Temple de Thor (3×3)** → `building__temple_thor.png`

```text
Isometric game asset (follow the series rules). Footprint: 3x3 tiles. Subject: a stave church temple to Thor with steep roofs, dragon heads and a golden hammer symbol. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__temple_thor@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__temple_thor@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__temple_thor@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__temple_thor@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Temple de Freyja (3×3)** → `building__temple_freyja.png`

```text
Isometric game asset (follow the series rules). Footprint: 3x3 tiles. Subject: a stave church temple to Freyja with steep roofs, flower garlands and a golden falcon symbol. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__temple_freyja@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__temple_freyja@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__temple_freyja@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__temple_freyja@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Jardin (1×1)** → `building__garden.png`

```text
Isometric game asset (follow the series rules). Footprint: 1x1 tile. Subject: a small Nordic garden with wildflowers and a white birch tree. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__garden@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__garden@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__garden@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__garden@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Pierre runique (1×1)** → `building__runestone.png`

```text
Isometric game asset (follow the series rules). Footprint: 1x1 tile. Subject: a tall carved Viking runestone with a red-painted serpent ribbon of runes, on a grassy base. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__runestone@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__runestone@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__runestone@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__runestone@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Halle du roi (3×3, unique)** → `building__royal_hall.png`

```text
Isometric game asset (follow the series rules). Footprint: 3x3 tiles. Subject: the king's great hall: the grandest Viking longhouse, gilded dragon-head gables, royal blue banner, carved pillars. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__royal_hall@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__royal_hall@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__royal_hall@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__royal_hall@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Maison du collecteur (2×2)** → `building__tax_office.png`

```text
Isometric game asset (follow the series rules). Footprint: 2x2 tiles. Subject: a Viking tax collector's house with an iron-bound chest of silver coins by the door. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__tax_office@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__tax_office@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__tax_office@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__tax_office@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Poste de garde (1×1)** → `building__guard_post.png`

```text
Isometric game asset (follow the series rules). Footprint: 1x1 tile. Subject: a tall wooden Viking watchtower with a red pennant. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__guard_post@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__guard_post@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__guard_post@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__guard_post@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Halle des guerriers (3×3)** → `building__warrior_hall.png`

```text
Isometric game asset (follow the series rules). Footprint: 3x3 tiles. Subject: a Viking warriors' hall with painted round shields along the walls and weapon racks. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__warrior_hall@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__warrior_hall@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__warrior_hall@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__warrior_hall@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Bergerie** → `building__sheepfold.png`

```text
Isometric game asset (follow the series rules). Footprint: 3x3 tiles. Subject: a Norse sheepfold: wooden fenced paddock with fluffy white sheep and a small thatched shelter. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__sheepfold@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__sheepfold@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__sheepfold@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__sheepfold@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Rucher** → `building__apiary.png`

```text
Isometric game asset (follow the series rules). Footprint: 2x2 tiles. Subject: a small Norse apiary: four woven straw beehives (skeps) on a flowery meadow patch. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__apiary@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__apiary@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__apiary@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__apiary@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Chasseur de phoques** → `building__sealer.png`

```text
Isometric game asset (follow the series rules). Footprint: 2x2 tiles. Subject: a seal hunter's shore hut: small turf-roofed hut, an iron cauldron rendering blubber with steam, oil barrels. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__sealer@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__sealer@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__sealer@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__sealer@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Brasserie d'hydromel** → `building__mead_brewery.png`

```text
Isometric game asset (follow the series rules). Footprint: 2x2 tiles. Subject: a Norse mead brewery: timber longhouse with thatched roof and a row of oak barrels with golden tops in front. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__mead_brewery@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__mead_brewery@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__mead_brewery@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__mead_brewery@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Forge** → `building__smithy.png`

```text
Isometric game asset (follow the series rules). Footprint: 2x2 tiles. Subject: a Norse smithy: low stone workshop with dark slate roof, a chimney, a glowing forge and an anvil in front. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__smithy@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__smithy@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__smithy@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__smithy@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Sauna** → `building__sauna.png`

```text
Isometric game asset (follow the series rules). Footprint: 2x2 tiles. Subject: a small Nordic log sauna with turf roof, a stone chimney releasing steam and a wooden tub of cold water. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__sauna@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__sauna@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__sauna@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__sauna@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Halle des sagas** → `building__skald_hall.png`

```text
Isometric game asset (follow the series rules). Footprint: 3x3 tiles. Subject: a Norse saga house: carved timber hall with green turf roof, a campfire and wooden benches in front where tales are told. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__skald_hall@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__skald_hall@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__skald_hall@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__skald_hall@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**École des skaldes** → `building__skald_school.png`

```text
Isometric game asset (follow the series rules). Footprint: 2x2 tiles. Subject: a small Norse school of skalds: a thatched timber hall with an open porch where young poets practise with a wooden harp and a bronze lur horn. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__skald_school@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__skald_school@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__skald_school@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__skald_school@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**École des runes** → `building__rune_school.png`

```text
Isometric game asset (follow the series rules). Footprint: 2x2 tiles. Subject: a Norse rune school: a turf-roofed timber house with small practice runestones in front and a carver at work. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__rune_school@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__rune_school@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__rune_school@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__rune_school@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Pierre du Thing** → `building__thing_stone.png`

```text
Isometric game asset (follow the series rules). Footprint: 2x2 tiles. Subject: a Norse Thing assembly site: a ring of standing stones on a grassy mound around a tall law stone, with a red banner. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__thing_stone@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__thing_stone@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__thing_stone@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__thing_stone@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Cour d'entraînement** → `building__training_yard.png`

```text
Isometric game asset (follow the series rules). Footprint: 2x2 tiles. Subject: a Norse training yard: a small thatched hut, wooden training posts, an archery target and a sand patch for wrestling. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__training_yard@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__training_yard@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__training_yard@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__training_yard@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Champ des jeux** → `building__games_field.png`

```text
Isometric game asset (follow the series rules). Footprint: 3x3 tiles. Subject: a Norse games field: a sand wrestling ring surrounded by a low wooden fence, a timber grandstand and a red banner on a tall pole. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__games_field@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__games_field@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__games_field@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__games_field@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Sanctuaire d'Odin** → `building__sanctuary_odin.png`

```text
Isometric game asset (follow the series rules). Footprint: 4x4 tiles. Subject: a grand Norse sanctuary of Odin: a huge three-tiered stave church of dark timber with dragon-head gables, a tall spire topped by a raven, a stone forecourt with a spear-bearing idol and fire braziers at the corners. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__sanctuary_odin@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__sanctuary_odin@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__sanctuary_odin@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__sanctuary_odin@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Sanctuaire de Thor** → `building__sanctuary_thor.png`

```text
Isometric game asset (follow the series rules). Footprint: 4x4 tiles. Subject: a grand Norse sanctuary of Thor: a huge three-tiered stave church of dark timber, golden hammer emblem on the spire, stone forecourt with a great iron hammer statue and fire braziers at the corners. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__sanctuary_thor@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__sanctuary_thor@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__sanctuary_thor@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__sanctuary_thor@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Sanctuaire de Freyja** → `building__sanctuary_freyja.png`

```text
Isometric game asset (follow the series rules). Footprint: 4x4 tiles. Subject: a grand Norse sanctuary of Freyja: a huge three-tiered stave church with green-tinted shingle roofs, flower garden and golden falcon emblem, a stone forecourt with a statue of the goddess with two cats and fire braziers. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__sanctuary_freyja@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__sanctuary_freyja@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__sanctuary_freyja@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__sanctuary_freyja@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Halle de Sigurd** → `building__hall_sigurd.png`

```text
Isometric game asset (follow the series rules). Footprint: 3x3 tiles. Subject: a Norse hero's hall for Sigurd the dragon slayer: a large carved timber longhouse, a red banner with a golden dragon on a tall pole, a dragon skull trophy by the door. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__hall_sigurd@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__hall_sigurd@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__hall_sigurd@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__hall_sigurd@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Halle de Brynhild** → `building__hall_brynhild.png`

```text
Isometric game asset (follow the series rules). Footprint: 3x3 tiles. Subject: a Norse hero's hall for Brynhild the valkyrie: a pale timber longhouse with white wing carvings on the gables, a light blue banner, shields and spears by the door. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__hall_brynhild@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__hall_brynhild@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__hall_brynhild@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__hall_brynhild@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Halle de Beowulf** → `building__hall_beowulf.png`

```text
Isometric game asset (follow the series rules). Footprint: 3x3 tiles. Subject: a Norse hero's hall for Beowulf the monster slayer: a sturdy timber mead-hall with green turf roof, a huge monster claw hung above the door, silver banner. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__hall_beowulf@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__hall_beowulf@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__hall_beowulf@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__hall_beowulf@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Halle de Ragnar** → `building__hall_ragnar.png`

```text
Isometric game asset (follow the series rules). Footprint: 3x3 tiles. Subject: a Norse hero's hall for Ragnar the sea king: a timber longhouse with a dragon-prow ornament, a blue banner with a raven, oars and round shields along the wall. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__hall_ragnar@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__hall_ragnar@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__hall_ragnar@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__hall_ragnar@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »

**Chantier naval** → `building__shipyard.png`

```text
Isometric game asset (follow the series rules). Footprint: 3x3 tiles. Subject: a Viking shipyard on the shore: a wooden slipway with a longship under construction (dragon prow, striped red sail), a small turf-roofed shed, stacked logs. Square image, 1024x1024, transparent background.
```

Les 3 autres faces (pour tourner la carte), dans la même conversation :

- Face est → `building__shipyard@east.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image. »
- Face nord → `building__shipyard@north.png` : « Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image. »
- Face ouest → `building__shipyard@west.png` : « Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image. »

Hiver (facultatif) → `building__shipyard@winter.png` (et `@east@winter`, `@north@winter`, `@west@winter` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »
