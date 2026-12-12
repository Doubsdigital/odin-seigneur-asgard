/**
 * Importe les images générées (GPT, Gemini…) dans le jeu.
 *
 *   pnpm sprites            importe tout ce qui est dans art/inbox/
 *   pnpm sprites --status   liste les images faites et celles qui manquent
 *   pnpm sprites --prompts  régénère art/PROMPTS.md depuis le catalogue
 *
 * Nom de fichier = clé du catalogue avec « __ » à la place de « / » :
 *   building__granary.png, house__level-3.png, decor__tree.2.png,
 *   terrain__grass@winter.png…
 * Planche de variantes (une image, grille 2 × 2) : decor__tree.sheet.png ou
 * decor__tree.sheet@winter.png → découpée en decor/tree, tree.2, tree.3, tree.4.
 *
 * Pour chaque image : fond uni retiré s'il n'est pas transparent, bords vides
 * rognés, largeur ramenée à (taille de l'emprise × 256 px), écriture dans
 * apps/client/public/sprites/ et mise à jour de index.json. L'original part
 * dans art/inbox/done/.
 */

import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  renameSync,
  writeFileSync,
} from "node:fs";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const ART = join(ROOT, "art");
const INBOX = join(ART, "inbox");
const DONE = join(INBOX, "done");
const OUT = join(ROOT, "apps", "client", "public", "sprites");
const INDEX = join(OUT, "index.json");

interface CatalogItem {
  key: string;
  size: number;
  fr: string;
  subject: string;
  winterVariant: boolean;
  variants: number;
  /** Variantes demandées en une seule image (grille 2 × 2), découpée à l'import. */
  sheet?: boolean;
}
interface Catalog {
  pixelsPerTile: number;
  items: CatalogItem[];
}
interface IndexEntry {
  file: string;
  scale?: number;
  dx?: number;
  dy?: number;
}

const catalog = JSON.parse(readFileSync(join(ART, "catalog.json"), "utf8")) as Catalog;
const index: Record<string, IndexEntry> = existsSync(INDEX)
  ? (JSON.parse(readFileSync(INDEX, "utf8")) as Record<string, IndexEntry>)
  : {};

/**
 * « decor__tree.2@winter.png » → clé « decor/tree.2@winter », base « decor/tree ».
 * Vues pour la rotation de la carte : « building__granary@east.png »
 * (et « @north », « @west », éventuellement suivies de « @winter »).
 */
function parseName(file: string): { key: string; base: string } {
  const key = file.slice(0, -extname(file).length).replaceAll("__", "/");
  const base = key
    .replace(/@winter$/, "")
    .replace(/@(east|north|west)$/, "")
    .replace(/\.\d+$/, "");
  return { key, base };
}

/** Retire un fond uni (pris aux quatre coins) par remplissage depuis les bords. */
function removeBackground(data: Buffer, width: number, height: number): void {
  const at = (x: number, y: number): number => (y * width + x) * 4;
  const corners = [at(0, 0), at(width - 1, 0), at(0, height - 1), at(width - 1, height - 1)];
  if (corners.every((i) => data[i + 3]! < 16)) return; // déjà transparent
  const bg = [0, 1, 2].map((c) => corners.reduce((s, i) => s + data[i + c]!, 0) / 4);
  const close = (i: number): boolean =>
    Math.abs(data[i]! - bg[0]!) +
      Math.abs(data[i + 1]! - bg[1]!) +
      Math.abs(data[i + 2]! - bg[2]!) <
    60;
  const seen = new Uint8Array(width * height);
  const stack: number[] = [];
  for (let x = 0; x < width; x++) stack.push(x, (height - 1) * width + x);
  for (let y = 0; y < height; y++) stack.push(y * width, y * width + width - 1);
  while (stack.length) {
    const p = stack.pop()!;
    if (seen[p]) continue;
    seen[p] = 1;
    if (!close(p * 4)) continue;
    data[p * 4 + 3] = 0;
    const x = p % width;
    const y = (p - x) / width;
    if (x > 0) stack.push(p - 1);
    if (x < width - 1) stack.push(p + 1);
    if (y > 0) stack.push(p - width);
    if (y < height - 1) stack.push(p + width);
  }
}

/** Cadre des pixels visibles. */
function bounds(data: Buffer, width: number, height: number) {
  let left = width;
  let top = height;
  let right = -1;
  let bottom = -1;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * 4 + 3]! < 16) continue;
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
  }
  return right < 0 ? null : { left, top, width: right - left + 1, height: bottom - top + 1 };
}

/** Détoure, rogne, redimensionne et range une image (ou une case de planche). */
async function saveSprite(
  data: Buffer,
  width: number,
  height: number,
  key: string,
  item: CatalogItem,
): Promise<void> {
  removeBackground(data, width, height);
  const box = bounds(data, width, height);
  if (!box) {
    console.warn(`⚠️  ${key} : image vide après détourage, ignorée.`);
    return;
  }
  const out = `${key.replaceAll("/", "__")}.png`;
  await sharp(data, { raw: { width, height, channels: 4 } })
    .extract(box)
    .resize({ width: item.size * catalog.pixelsPerTile })
    .png({ compressionLevel: 9 })
    .toFile(join(OUT, out));
  index[key] = { ...index[key], file: out };
  console.log(`✅ ${key} (${item.fr}) → ${out}`);
}

/** Planche 2 × 2 : chaque quart devient une variante. */
const SHEET = { cols: 2, rows: 2 };

async function importFile(file: string): Promise<void> {
  const ext = extname(file);
  const raw = file.slice(0, -ext.length);
  const sheet = /\.sheet(@winter)?$/.exec(raw);
  const { key, base } = parseName(sheet ? `${raw.replace(/\.sheet(@winter)?$/, "")}${ext}` : file);
  const item = catalog.items.find((i) => i.key === base);
  if (!item) {
    console.warn(`⚠️  ${file} : clé « ${base} » absente du catalogue (art/catalog.json), ignorée.`);
    return;
  }
  const { data, info } = await sharp(join(INBOX, file))
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  if (sheet) {
    const winter = sheet[1] ?? "";
    const cw = Math.floor(info.width / SHEET.cols);
    const ch = Math.floor(info.height / SHEET.rows);
    for (let r = 0; r < SHEET.rows; r++) {
      for (let c = 0; c < SHEET.cols; c++) {
        const n = r * SHEET.cols + c;
        const cell = await sharp(data, {
          raw: { width: info.width, height: info.height, channels: 4 },
        })
          .extract({ left: c * cw, top: r * ch, width: cw, height: ch })
          .raw()
          .toBuffer();
        await saveSprite(cell, cw, ch, `${base}${n === 0 ? "" : `.${n + 1}`}${winter}`, item);
      }
    }
  } else {
    await saveSprite(data, info.width, info.height, key, item);
  }
  mkdirSync(DONE, { recursive: true });
  renameSync(join(INBOX, file), join(DONE, file));
}

function status(): void {
  let done = 0;
  for (const item of catalog.items) {
    const has = Object.keys(index).some((k) => k === item.key || k.startsWith(`${item.key}.`));
    if (has) done++;
    console.log(`${has ? "✅" : "⬜"} ${item.key.padEnd(26)} ${item.fr}`);
  }
  console.log(`\n${done} / ${catalog.items.length} images faites.`);
}

/** Style commun, répété en entier dans chaque prompt (aucune base à coller). */
const STYLE =
  "Style: detailed hand-painted digital painting in the spirit of the classic 2000s isometric city-building games, natural Nordic colours (weathered wood, green turf, grey stone, red and ochre accents), slightly stylised and readable at small size. Warm sunlight from the upper-left, soft shadow falling to the lower-right.";
const CLEAN = "No text, no letters, no logos, no frame, no UI, no watermark.";

const SEASONS = {
  summer: "Season: bright northern summer.",
  winter:
    "Season: deep winter: thick snow on roofs and on the ground, frosty pale colours, a few icicles.",
};

/** Faces des bâtiments quand la carte tourne : la caméra fait le tour, le soleil reste en haut à gauche. */
const VIEWS: Array<[string, string, string]> = [
  ["", "Face principale", "Its main entrance faces the lower-right of the image."],
  [
    "@east",
    "Face est",
    "Show the building from its other side: the camera has orbited 90° to the east, so the side that would face the lower-right now faces the lower-left and we see what was its right side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.",
  ],
  [
    "@north",
    "Face nord",
    "Show the back of the building: the camera has orbited 180° around it, the main entrance is hidden on the far side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from behind.",
  ],
  [
    "@west",
    "Face ouest",
    "Show the building from its other side: the camera has orbited 90° to the west, so we see what was its left side. If you already drew this building in this conversation, keep it exactly identical (same size, shape, colours and details), only seen from this side.",
  ],
];

const isFlat = (item: CatalogItem): boolean =>
  item.key.startsWith("terrain/") || item.key === "building/road";

/** Prompt complet d'une image (ou d'une planche 2 × 2 de variantes). */
function promptFor(item: CatalogItem, season: "summer" | "winter", view: string): string {
  const n = item.size;
  const tiles = `${n}×${n} tile${n > 1 ? "s" : ""}`;
  const projection =
    "True 2:1 isometric (dimetric) projection, camera looking from the south: the ground footprint is a diamond exactly twice as wide as it is tall.";
  if (item.sheet) {
    const what = isFlat(item)
      ? `a perfectly flat diamond ground tile (no height, no objects): ${item.subject}`
      : `${item.subject}, standing on a one-tile diamond footprint`;
    return [
      `Hand-painted isometric game art for a Viking city-building game: a sprite sheet of FOUR different variations of ${what}.`,
      "Layout: a 2×2 grid. The image is split into four equal quarters; put exactly one variation in each quarter, centred in it, entirely inside it, with wide empty margins so that nothing crosses into another quarter. The four variations must differ (shape, details) but share the same size, style, angle and lighting.",
      `${projection} In each quarter, the footprint diamond is about 90% of the quarter's width.`,
      "Background: one uniform flat pure white (#FFFFFF) everywhere around and between the four variations; no ground, no scenery, no grid lines, no borders.",
      STYLE,
      SEASONS[season],
      CLEAN,
      "Square image, 1024×1024.",
    ].join("\n");
  }
  if (isFlat(item)) {
    return [
      `Hand-painted isometric game art for a Viking city-building game: one ground tile showing ${item.subject}.`,
      `${projection} The tile is perfectly flat (no height, no objects) and its diamond fills the full width of the image: left and right corners touch the image edges.`,
      "Background: fully transparent outside the diamond (PNG with alpha).",
      STYLE,
      SEASONS[season],
      CLEAN,
      "Square image, 1024×1024.",
    ].join("\n");
  }
  return [
    `Hand-painted isometric game art for a Viking city-building game: ${item.subject}.`,
    `${projection} The footprint covers ${tiles} and spans the full width of the image: its left and right corners touch the image edges. The object rises above it; leave empty space only at the top. One single object, centred, entirely visible, nothing cropped. A person would be about one third of a tile wide.`,
    view,
    "Background: fully transparent (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.",
    STYLE,
    SEASONS[season],
    CLEAN,
    "Square image, 1024×1024.",
  ]
    .filter(Boolean)
    .join("\n");
}

function prompts(): void {
  const lines: string[] = [
    "# Prompts pour les images d'Odin",
    "",
    "Fichier généré par `pnpm sprites --prompts` à partir de `art/catalog.json`.",
    "",
    "**Chaque prompt est complet** : copiez-le tel quel, rien d'autre à coller avant.",
    "",
    "- Enregistrez chaque image dans `art/inbox/` sous le **nom indiqué**, puis lancez `pnpm sprites`.",
    "- **Planches** (petits décors, sols) : un seul prompt donne 4 variantes en grille 2 × 2 sur fond blanc ; `pnpm sprites` découpe la planche et détoure chaque variante tout seul.",
    "- **Bâtiments** : faites les 4 faces **dans la même conversation**, à la suite (face principale d'abord), pour que l'IA garde le même bâtiment.",
    "- **Hiver** : facultatif, à la fin du fichier. Sans image d'hiver, le jeu garde l'image d'été.",
    "",
  ];
  const groups: Record<string, string> = {
    terrain: "Sols",
    decor: "Décor",
    house: "Maisons",
    building: "Bâtiments",
  };
  const block = (title: string, file: string, text: string): void => {
    lines.push(`**${title}** → \`${file}\``, "", "```text", text, "```", "");
  };
  for (const season of ["summer", "winter"] as const) {
    lines.push(season === "summer" ? "## Été (images principales)" : "## Hiver (facultatif)", "");
    let group = "";
    for (const item of catalog.items) {
      if (season === "winter" && !item.winterVariant) continue;
      const g = item.key.split("/")[0]!;
      if (g !== group) {
        group = g;
        lines.push(`### ${groups[g] ?? g}`, "");
      }
      const name = item.key.replaceAll("/", "__");
      const w = season === "winter" ? "@winter" : "";
      if (item.sheet) {
        block(
          `${item.fr} — planche de 4 variantes`,
          `${name}.sheet${w}.png`,
          promptFor(item, season, ""),
        );
        continue;
      }
      const faces = isFlat(item) || g === "decor" ? [VIEWS[0]!] : VIEWS;
      for (const [suffix, fr, text] of faces) {
        const title = faces.length > 1 ? `${item.fr} — ${fr}` : item.fr;
        block(
          title,
          `${name}${suffix}${w}.png`,
          promptFor(item, season, faces.length > 1 ? text : ""),
        );
      }
    }
  }
  writeFileSync(join(ART, "PROMPTS.md"), `${lines.join("\n")}\n`);
  console.log(`art/PROMPTS.md écrit (${catalog.items.length} éléments).`);
}

mkdirSync(OUT, { recursive: true });
if (process.argv.includes("--status")) {
  status();
} else if (process.argv.includes("--prompts")) {
  prompts();
} else {
  const files = readdirSync(INBOX).filter((f) => /\.(png|jpe?g|webp)$/i.test(f));
  if (files.length === 0) console.log("Aucune image dans art/inbox/.");
  for (const f of files) await importFile(f);
  const sorted = Object.fromEntries(Object.entries(index).sort(([a], [b]) => a.localeCompare(b)));
  writeFileSync(INDEX, `${JSON.stringify(sorted, null, 2)}\n`);
}
