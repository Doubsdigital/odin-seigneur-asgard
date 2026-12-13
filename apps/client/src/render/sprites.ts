/**
 * Banque d'images : charge les images déposées dans `public/sprites/` (listées
 * par `public/sprites/index.json`, que tient à jour `pnpm sprites:import`).
 * Une image absente laisse la place au dessin vectoriel d'origine.
 *
 * Clés : voir `spriteCatalog.ts`. Variantes : `decor/tree.2`, `decor/tree.3`…
 * (choisies selon la position) ; version hivernale : suffixe `@winter`.
 */

import type { Texture } from "pixi.js";
import { Assets, Sprite, Texture as PixiTexture } from "pixi.js";
import { TILE_W } from "./iso";

export interface SpriteEntry {
  /** Fichier dans `public/sprites/`. */
  file: string;
  /** Largeur affichée = taille de l'emprise × 64 × scale (1 par défaut). */
  scale?: number;
  /** Décalage en pixels du monde (le bas de l'image est posé sur le coin sud). */
  dx?: number;
  dy?: number;
}

interface Loaded {
  texture: Texture;
  entry: SpriteEntry;
}

export class SpriteBank {
  private readonly loaded = new Map<string, Loaded>();
  /** Clé de base → variantes chargées (`tree`, `tree.2`…). */
  private readonly groups = new Map<string, string[]>();

  get size(): number {
    return this.loaded.size;
  }

  async load(base = import.meta.env.BASE_URL): Promise<void> {
    let index: Record<string, SpriteEntry>;
    try {
      const res = await fetch(`${base}sprites/index.json`, { cache: "no-cache" });
      if (!res.ok) return;
      index = (await res.json()) as Record<string, SpriteEntry>;
    } catch {
      return;
    }
    await Promise.all(
      Object.entries(index).map(async ([key, entry]) => {
        try {
          const texture = await Assets.load<Texture>(`${base}sprites/${entry.file}`);
          this.loaded.set(key, {
            texture: key.startsWith("terrain/")
              ? trimGround(texture)
              : processObject(
                  texture,
                  /^decor\/(tree|birch|stump|rock)\b/.test(key)
                    ? "tree"
                    : /^decor\/(mountain|crag)\b/.test(key)
                      ? "mountain"
                      : null,
                ),
            entry,
          });
        } catch {
          // Image illisible : on garde le dessin d'origine.
        }
      }),
    );
    for (const key of [...this.loaded.keys()].sort()) {
      const group = key.replace(/\.\d+(?=@|$)/, "");
      const list = this.groups.get(group) ?? [];
      list.push(key);
      this.groups.set(group, list);
    }
  }

  private readonly feathered = new Map<Texture, Texture>();

  /**
   * Image de sol aux bords fondus (opaque au centre, transparente au bord),
   * agrandie : posée par-dessus les cases voisines d'un autre terrain, elle
   * adoucit la limite (herbe qui gagne sur le sable, roche sur l'herbe…).
   */
  makeFeathered(
    key: string,
    center: { x: number; y: number },
    pick = 0,
    winter = false,
  ): Sprite | null {
    const found = this.find(key, pick, winter);
    if (!found) return null;
    let texture = this.feathered.get(found.texture);
    if (!texture) {
      texture = featherGround(found.texture);
      this.feathered.set(found.texture, texture);
    }
    const sprite = new Sprite(texture);
    sprite.anchor.set(0.5, 0.5);
    sprite.scale.set((TILE_W * FEATHER_SPREAD) / texture.width);
    sprite.position.set(center.x, center.y);
    return sprite;
  }

  /** Image source (sol) pour peindre la carte d'un seul tenant. */
  source(key: string, winter = false): CanvasImageSource | null {
    const found = this.find(key, 0, winter);
    return (found?.texture.source.resource as CanvasImageSource | undefined) ?? null;
  }

  has(key: string): boolean {
    return this.groups.has(key);
  }

  /** Variante choisie par `pick` (0–1), version d'hiver si elle existe. */
  private find(key: string, pick: number, winter: boolean): Loaded | undefined {
    if (winter) {
      const w = this.find(`${key}@winter`, pick, false);
      if (w) return w;
    }
    // Le groupe « x@winter » ne contient que des versions d'hiver : ne pas les écarter.
    const variants = key.endsWith("@winter")
      ? this.groups.get(key)
      : this.groups.get(key)?.filter((k) => !k.endsWith("@winter"));
    if (!variants || variants.length === 0) return undefined;
    const chosen = variants[Math.floor(pick * variants.length) % variants.length]!;
    return this.loaded.get(chosen);
  }

  /**
   * Image posée sur une emprise : le bas de l'image sur le coin sud, centrée,
   * aussi large que l'emprise. `south` = coin sud dans le repère du monde.
   */
  make(
    key: string,
    size: number,
    south: { x: number; y: number },
    pick = 0,
    winter = false,
  ): Sprite | null {
    const found = this.find(key, pick, winter);
    if (!found) return null;
    const { texture, entry } = found;
    const sprite = new Sprite(texture);
    sprite.anchor.set(0.5, 1);
    const width = size * TILE_W * (entry.scale ?? 1);
    sprite.scale.set(width / texture.width);
    sprite.position.set(south.x + (entry.dx ?? 0), south.y + (entry.dy ?? 0));
    return sprite;
  }
}

/** Part de l'image de sol gardée autour du centre : le liseré du bord est rogné. */
const GROUND_KEEP = 0.84;

/**
 * Les images de sol générées ont un liseré (plus clair ou plus sombre) le long
 * du losange, qui dessine un quadrillage une fois les tuiles posées. On agrandit
 * l'image autour de son centre et on la recoupe au losange : il ne reste que
 * l'intérieur, sans bord.
 */
function trimGround(texture: Texture): Texture {
  const source = texture.source.resource as CanvasImageSource | undefined;
  const w = texture.width;
  const h = texture.height;
  if (!source || typeof document === "undefined") return texture;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return texture;
  ctx.beginPath();
  ctx.moveTo(w / 2, 0);
  ctx.lineTo(w, h / 2);
  ctx.lineTo(w / 2, h);
  ctx.lineTo(0, h / 2);
  ctx.closePath();
  ctx.clip();
  const sw = w * GROUND_KEEP;
  const sh = h * GROUND_KEEP;
  ctx.drawImage(source, (w - sw) / 2, (h - sh) / 2, sw, sh, 0, 0, w, h);
  return PixiTexture.from(canvas);
}

/**
 * Arbres, souches, rochers : l'image porte sa propre dalle de sol en losange.
 * On l'estompe vers les bords pour que l'objet se fonde dans le terrain
 * (plus d'effet « carreau » sous chaque arbre).
 */
/**
 * `tree` : la dalle d'herbe sous l'arbre s'efface, le pied reste.
 * `mountain` : le socle en losange des montagnes s'arrondit et se fond dans
 * le sol (plus de carrés au pied des massifs).
 */
function processObject(texture: Texture, soften: "tree" | "mountain" | null): Texture {
  const source = texture.source.resource as CanvasImageSource | undefined;
  const w = texture.width;
  const h = texture.height;
  if (!source || typeof document === "undefined") return texture;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return texture;
  ctx.drawImage(source, 0, 0, w, h);
  // Liseré blanc laissé par le détourage (fond blanc) : il fait « neige » de
  // loin. Les pixels semi-transparents très clairs disparaissent.
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const a = d[i + 3]!;
    if (a === 0 || a > 235) continue;
    if (Math.min(d[i]!, d[i + 1]!, d[i + 2]!) > 165) d[i + 3] = 0;
  }
  shadowFromWhite(d, w, h);
  ctx.putImageData(img, 0, 0);
  if (!soften) return PixiTexture.from(canvas);
  const mask = document.createElement("canvas");
  mask.width = w;
  mask.height = h;
  const m = mask.getContext("2d");
  if (!m) return texture;
  const top = h - w / 2; // haut du losange de sol
  // Tout ce qui est au-dessus de la dalle reste plein, puis s'efface en descendant.
  const mtn = soften === "mountain";
  const fadeH = mtn ? w / 3.2 : w / 5;
  const fade = m.createLinearGradient(0, top, 0, top + fadeH);
  fade.addColorStop(0, "rgba(0,0,0,1)");
  fade.addColorStop(1, "rgba(0,0,0,0)");
  m.fillStyle = "#000";
  m.fillRect(0, 0, w, Math.max(0, top));
  m.fillStyle = fade;
  m.fillRect(0, top, w, fadeH);
  // Le pied (tronc, racines) reste visible au centre de la dalle.
  m.globalCompositeOperation = "lighter";
  m.setTransform(1, 0, 0, 0.5, 0, h - w / 2);
  const foot = m.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
  foot.addColorStop(0, "rgba(0,0,0,1)");
  foot.addColorStop(mtn ? 0.5 : 0.25, "rgba(0,0,0,0.95)");
  foot.addColorStop(mtn ? 0.86 : 0.6, "rgba(0,0,0,0)");
  m.fillStyle = foot;
  m.fillRect(0, 0, w, w);
  ctx.globalCompositeOperation = "destination-in";
  ctx.drawImage(mask, 0, 0);
  return PixiTexture.from(canvas);
}

/** Agrandissement des tuiles fondues : jusqu'où elles débordent sur les voisines. */
const FEATHER_SPREAD = 1.9;

function featherGround(texture: Texture): Texture {
  const source = texture.source.resource as CanvasImageSource | undefined;
  const w = texture.width;
  const h = texture.height;
  if (!source || typeof document === "undefined") return texture;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return texture;
  ctx.drawImage(source, 0, 0, w, h);
  // Masque elliptique : plein au centre, nul avant les bords du losange.
  ctx.globalCompositeOperation = "destination-in";
  ctx.setTransform(1, 0, 0, h / w, 0, 0);
  const g = ctx.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
  g.addColorStop(0, "rgba(0,0,0,1)");
  g.addColorStop(0.3, "rgba(0,0,0,0.9)");
  g.addColorStop(0.68, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, w);
  return PixiTexture.from(canvas);
}

/**
 * Ombre portée peinte sur fond blanc : après détourage, elle reste en plaques
 * gris clair (taches « neige » au pied des arbres). On part du vide autour de
 * l'objet et on gagne les pixels gris clairs, neutres et lisses qui le
 * touchent : chacun devient une ombre sombre transparente, d'autant plus
 * opaque que le gris était foncé. L'écorce blanche des bouleaux, texturée,
 * arrête la propagation.
 */
function shadowFromWhite(d: Uint8ClampedArray, w: number, h: number): void {
  const lum = (i: number): number => (d[i]! + d[i + 1]! + d[i + 2]!) / 3;
  const greyish = (i: number): boolean => {
    if (d[i + 3]! === 0) return false;
    const lo = Math.min(d[i]!, d[i + 1]!, d[i + 2]!);
    const hi = Math.max(d[i]!, d[i + 1]!, d[i + 2]!);
    return lo > 130 && hi - lo < 22;
  };
  const seen = new Uint8Array(w * h);
  const queue: number[] = [];
  for (let p = 0; p < w * h; p++) {
    if (d[p * 4 + 3]! !== 0) continue;
    seen[p] = 1;
    queue.push(p);
  }
  // Fond blanc resté coincé entre les branches ou les troncs : on part aussi
  // des plages blanches unies (blanc tout autour, à 3 pixels).
  const white = (p: number): boolean =>
    d[p * 4 + 3]! > 0 && Math.min(d[p * 4]!, d[p * 4 + 1]!, d[p * 4 + 2]!) > 236;
  for (let y = 3; y < h - 3; y++) {
    for (let x = 3; x < w - 3; x++) {
      const p = y * w + x;
      if (seen[p] || !white(p)) continue;
      let flat = true;
      for (let dy = -3; dy <= 3 && flat; dy += 3)
        for (let dx = -3; dx <= 3 && flat; dx += 3) flat = white(p + dy * w + dx);
      if (!flat) continue;
      seen[p] = 2;
      queue.push(p);
    }
  }
  while (queue.length > 0) {
    const p = queue.pop()!;
    const x = p % w;
    const from = p * 4;
    const fromClear = d[from + 3]! === 0;
    for (const q of [p - 1, p + 1, p - w, p + w]) {
      if (q < 0 || q >= w * h || seen[q]) continue;
      if ((q === p - 1 && x === 0) || (q === p + 1 && x === w - 1)) continue;
      const i = q * 4;
      if (!greyish(i)) continue;
      // Lisse : peu d'écart avec le pixel d'où l'on vient (sauf depuis le vide).
      if (!fromClear && Math.abs(lum(i) - lum(from)) > 9) continue;
      seen[q] = 2;
      queue.push(q);
    }
  }
  for (let p = 0; p < w * h; p++) {
    if (seen[p] !== 2) continue;
    const i = p * 4;
    const dark = Math.max(0, 255 - lum(i));
    d[i] = 18;
    d[i + 1] = 24;
    d[i + 2] = 16;
    d[i + 3] = Math.min(150, Math.round((dark * 1.6 * d[i + 3]!) / 255));
  }
}
