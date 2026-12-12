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

async function importFile(file: string): Promise<void> {
  const { key, base } = parseName(file);
  const item = catalog.items.find((i) => i.key === base);
  if (!item) {
    console.warn(`⚠️  ${file} : clé « ${base} » absente du catalogue (art/catalog.json), ignorée.`);
    return;
  }
  const { data, info } = await sharp(join(INBOX, file))
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  removeBackground(data, info.width, info.height);
  const box = bounds(data, info.width, info.height);
  if (!box) {
    console.warn(`⚠️  ${file} : image vide après détourage, ignorée.`);
    return;
  }
  const target = item.size * catalog.pixelsPerTile;
  const out = `${key.replaceAll("/", "__")}.png`;
  await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
    .extract(box)
    .resize({ width: target })
    .png({ compressionLevel: 9 })
    .toFile(join(OUT, out));
  index[key] = { ...index[key], file: out };
  mkdirSync(DONE, { recursive: true });
  renameSync(join(INBOX, file), join(DONE, file));
  console.log(`✅ ${key} (${item.fr}) → ${out}`);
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

/** Style commun à toutes les images (à coller en tête de chaque conversation). */
const MASTER = `You are creating game art for "Odin: Lord of Asgard", an isometric Viking city-building strategy game in the spirit of the classic 2000s isometric city builders.

STRICT RULES FOR EVERY IMAGE:
- Projection: true 2:1 isometric (dimetric) view, camera from the south. The ground footprint of the object is a diamond exactly twice as wide as it is tall.
- The footprint diamond spans the FULL WIDTH of the image: its left and right corners touch the left and right edges. The object rises above it; leave empty space only at the top.
- Fully transparent background (PNG with alpha). Nothing outside the footprint: no extra ground, no scenery, no other buildings.
- One single object, centred, entirely visible, nothing cropped.
- Style: detailed hand-painted digital painting, rich but natural Nordic colours (weathered wood, turf, grey stone, red and ochre accents), slightly stylised, readable at small size.
- Lighting: warm sun from the upper-left; soft shadow falling to the lower-right, only on the footprint.
- Scale: a person would be about one third of a tile wide.
- No text, no letters, no logos, no frame, no UI, no watermark.
- Same style, angle and lighting for every image of the series.`;

/** Vues des bâtiments quand la carte tourne (la caméra fait le tour, le soleil reste en haut à gauche de l'écran). */
const VIEWS: Array<[string, string, string]> = [
  [
    "east",
    "Face est",
    "Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the EAST: the building is turned a quarter turn on its footprint, so the side that faced the lower-right now faces the lower-left and we see its former right side. Light still comes from the upper-left of the image.",
  ],
  [
    "north",
    "Face nord",
    "Exactly the same building, same size, style, footprint and framing, but seen from the NORTH (camera orbited 180°): we now see the back of the building. Light still comes from the upper-left of the image.",
  ],
  [
    "west",
    "Face ouest",
    "Exactly the same building, same size, style, footprint and framing, but the camera has orbited 90° to the WEST: the building is turned a quarter turn the other way, so we see its former left side. Light still comes from the upper-left of the image.",
  ],
];

function prompts(): void {
  const lines: string[] = [
    "# Prompts pour les images d'Odin",
    "",
    "Fichier généré par `pnpm sprites --prompts` à partir de `art/catalog.json`.",
    "",
    "## 1. Prompt maître",
    "",
    "Collez-le **une fois au début de la conversation** avec GPT ou Gemini, puis demandez les images une par une avec les prompts de la section 2.",
    "",
    "```text",
    MASTER,
    "```",
    "",
    "## 2. Une image par prompt",
    "",
    "Enregistrez chaque image sous le **nom indiqué** dans `art/inbox/`, puis lancez `pnpm sprites`.",
    "",
  ];
  let group = "";
  for (const item of catalog.items) {
    const g = item.key.split("/")[0]!;
    if (g !== group) {
      group = g;
      const title =
        { terrain: "Sols", decor: "Décor", house: "Maisons", building: "Bâtiments" }[g] ?? g;
      lines.push(`### ${title}`, "");
    }
    const file = `${item.key.replaceAll("/", "__")}.png`;
    const tiles = `${item.size}x${item.size} tile${item.size > 1 ? "s" : ""}`;
    const flatTile = g === "terrain" || item.key === "building/road";
    const body = flatTile
      ? `Isometric game asset (follow the series rules). ${item.subject}. A perfectly flat 2:1 diamond tile that fills the full image width, transparent outside the diamond, no height, no objects. Square image, 1024x1024.`
      : `Isometric game asset (follow the series rules). Footprint: ${tiles}. Subject: ${item.subject}. Square image, 1024x1024, transparent background.`;
    lines.push(`**${item.fr}** → \`${file}\``, "", "```text", body, "```", "");
    if (item.variants > 1)
      lines.push(
        `Variantes (facultatif) : même prompt avec « another variation », enregistrées \`${file.replace(".png", ".2.png")}\`, \`${file.replace(".png", ".3.png")}\`…`,
        "",
      );
    if (!flatTile && g !== "decor") {
      lines.push(
        "Les 3 autres faces (pour tourner la carte), dans la même conversation :",
        "",
        ...VIEWS.map(
          ([suffix, fr, text]) =>
            `- ${fr} → \`${file.replace(".png", `@${suffix}.png`)}\` : « ${text} »`,
        ),
        "",
      );
    }
    if (item.winterVariant)
      lines.push(
        `Hiver (facultatif) → \`${file.replace(".png", "@winter.png")}\` (et \`@east@winter\`, \`@north@winter\`, \`@west@winter\` pour les autres faces) : « Same asset, same angle and framing, in deep winter: snow on roofs and ground, frosty colours. »`,
        "",
      );
  }
  writeFileSync(join(ART, "PROMPTS.md"), `${lines.join("\n")}\n`);
  console.log(`art/PROMPTS.md écrit (${catalog.items.length} images).`);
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
