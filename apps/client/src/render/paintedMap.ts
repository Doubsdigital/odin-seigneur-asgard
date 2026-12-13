/**
 * Carte peinte d'un seul tenant (comme le sol de Zeus) : au lieu de poser une
 * image par case — ce qui laisse voir le quadrillage et les répétitions — on
 * peint tout le sol dans une seule grande image.
 *
 * - Chaque sol (herbe, pré, sable, roche…) est une matière continue, tirée des
 *   images peintes et répétée en miroir (sans couture), dans le repère du monde.
 * - Les passages d'un sol à l'autre sont des masques flous : plus de bords nets.
 * - De grandes taches de couleur cassent la répétition.
 * - Les côtes ont un liseré de rochers clairs, comme les rivages de Zeus.
 * - Le relief est respecté : chaque case est peinte sur ses coins surélevés.
 */

import type { GameState } from "@odin/core";
import { TERRAIN } from "@odin/core";
import { footprint, tileToWorld, worldToTileExact } from "./iso";
import { hash2 } from "./palette";
import { smoothNoise } from "./ambience";

export type GroundSources = Partial<
  Record<
    "grass" | "meadow" | "sand" | "rock" | "forest" | "cliff" | "dry" | "lush" | "dirt",
    CanvasImageSource
  >
>;

export interface PaintedMap {
  canvas: HTMLCanvasElement;
  /** Coin haut-gauche dans le repère du monde. */
  x: number;
  y: number;
  /** Pixels du canevas par pixel du monde. */
  scale: number;
  /**
   * Poids des matières pour le grain (même cadrage) : rouge = roche,
   * vert = sable, bleu = sol de forêt ; le reste est de l'herbe.
   */
  weights: HTMLCanvasElement;
}

/** Taille (monde) d'une cellule de matière avant le miroir. */
const CELL_W = 112;
const CELL_H = 56;
const MAX_CANVAS = 4000;

function sourceSize(img: CanvasImageSource): { w: number; h: number } {
  const anyImg = img as { width: number | SVGAnimatedLength; height: number | SVGAnimatedLength };
  const w = typeof anyImg.width === "number" ? anyImg.width : 256;
  const h = typeof anyImg.height === "number" ? anyImg.height : 128;
  return { w, h };
}

/**
 * Matière sans couture ni motif : des « tampons » ronds, aux bords fondus,
 * découpés au centre de l'image de sol et posés au hasard (avec raccord aux
 * bords) sur une grande tuile de 1024 × 512 qui se répète sans se voir.
 */
function material(
  ctx: CanvasRenderingContext2D,
  img: CanvasImageSource,
  scale: number,
  seed: number,
): CanvasPattern | null {
  const { w, h } = sourceSize(img);
  const TW = 1024;
  const TH = 512;
  const tile = document.createElement("canvas");
  tile.width = TW;
  tile.height = TH;
  const t = tile.getContext("2d");
  if (!t) return null;
  // Fond : couleur moyenne de l'image.
  const one = document.createElement("canvas");
  one.width = 1;
  one.height = 1;
  const o = one.getContext("2d");
  if (!o) return null;
  o.drawImage(img, w * 0.3, h * 0.3, w * 0.4, h * 0.4, 0, 0, 1, 1);
  t.drawImage(one, 0, 0, TW, TH);
  // Tampon : centre de l'image, masque elliptique flou.
  const sw = Math.round(CELL_W * 1.4 * scale);
  const sh = Math.round(CELL_H * 1.4 * scale);
  const stamp = document.createElement("canvas");
  stamp.width = sw;
  stamp.height = sh;
  const st = stamp.getContext("2d");
  if (!st) return null;
  st.drawImage(img, w * 0.25, h * 0.25, w * 0.5, h * 0.5, 0, 0, sw, sh);
  st.globalCompositeOperation = "destination-in";
  st.setTransform(1, 0, 0, sh / sw, 0, 0);
  const g = st.createRadialGradient(sw / 2, sw / 2, 0, sw / 2, sw / 2, sw / 2);
  g.addColorStop(0, "rgba(0,0,0,1)");
  g.addColorStop(0.55, "rgba(0,0,0,0.85)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  st.fillStyle = g;
  st.fillRect(0, 0, sw, sw);
  const count = Math.ceil(((TW * TH) / (sw * sh)) * 4);
  for (let i = 0; i < count; i++) {
    const x = hash2(i * 3 + seed, 17) * TW;
    const y = hash2(i * 5 + seed, 41) * TH;
    const flip = hash2(i + seed, 77) > 0.5 ? -1 : 1;
    for (const dx of [-TW, 0, TW])
      for (const dy of [-TH, 0, TH]) {
        const px = x + dx;
        const py = y + dy;
        if (px + sw < 0 || py + sh < 0 || px - sw > TW || py - sh > TH) continue;
        t.setTransform(flip, 0, 0, 1, px, py);
        t.drawImage(stamp, -sw / 2, -sh / 2);
      }
  }
  return ctx.createPattern(tile, "repeat");
}

export function paintMap(
  state: GameState,
  sources: GroundSources,
  season: { winter: boolean; autumn: boolean },
): PaintedMap | null {
  if (typeof document === "undefined" || !sources.grass) return null;
  const W = state.width;
  const H = state.height;
  const T = (x: number, y: number): number | undefined =>
    x < 0 || y < 0 || x >= W || y >= H ? undefined : state.terrain[y * W + x];
  const water = (x: number, y: number): boolean => {
    // Hors carte : ni plage ni rivage (le bord de carte est une falaise).
    return T(x, y) === TERRAIN.Water;
  };

  // Emprise de la carte dans le monde (relief compris).
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (let y = 0; y <= H; y++)
    for (let x = 0; x <= W; x++) {
      if (x !== 0 && y !== 0 && x !== W && y !== H && (x + y) % 4) continue;
      const p = tileToWorld(x, y);
      minX = Math.min(minX, p.x);
      maxX = Math.max(maxX, p.x);
      minY = Math.min(minY, p.y - 60);
      maxY = Math.max(maxY, p.y);
    }
  const pad = 24;
  const S = Math.min(1, MAX_CANVAS / (maxX - minX + pad * 2));
  const cw = Math.ceil((maxX - minX) * S + pad * 2);
  const ch = Math.ceil((maxY - minY) * S + pad * 2);
  const ox = minX - pad / S;
  const oy = minY - pad / S;

  const make = (): [HTMLCanvasElement, CanvasRenderingContext2D] => {
    const c = document.createElement("canvas");
    c.width = cw;
    c.height = ch;
    const x = c.getContext("2d")!;
    x.setTransform(S, 0, 0, S, -ox * S, -oy * S);
    return [c, x];
  };
  const [canvas, ctx] = make();

  const diamond = (c: CanvasRenderingContext2D, x: number, y: number, grow = 0): void => {
    const f = footprint(x, y, 1);
    const cx = (f[0]! + f[2]! + f[4]! + f[6]!) / 4;
    const cy = (f[1]! + f[3]! + f[5]! + f[7]!) / 4;
    c.moveTo(f[0]! + (f[0]! - cx) * grow, f[1]! + (f[1]! - cy) * grow);
    for (let i = 2; i < 8; i += 2)
      c.lineTo(f[i]! + (f[i]! - cx) * grow, f[i + 1]! + (f[i + 1]! - cy) * grow);
    c.closePath();
  };

  /** Pose une matière sur les cases choisies, avec un bord flou de `blur` px. */
  const layer = (
    fill: CanvasPattern | string | null,
    pick: (x: number, y: number) => number,
    blur: number,
    composite: GlobalCompositeOperation = "source-over",
    target: CanvasRenderingContext2D = ctx,
  ): void => {
    if (!fill) return;
    const [mask, m] = make();
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const a = pick(x, y);
        if (a <= 0) continue;
        m.globalAlpha = Math.min(1, a);
        m.beginPath();
        diamond(m, x, y, 0.04);
        m.fill();
      }
    const [soft, s] = make();
    s.setTransform(1, 0, 0, 1, 0, 0);
    if (blur > 0) s.filter = `blur(${Math.max(1, blur * S)}px)`;
    s.drawImage(mask, 0, 0);
    s.filter = "none";
    s.globalCompositeOperation = "source-in";
    s.setTransform(S, 0, 0, S, -ox * S, -oy * S);
    s.fillStyle = fill;
    s.fillRect(ox, oy, cw / S, ch / S);
    target.save();
    target.setTransform(1, 0, 0, 1, 0, 0);
    target.globalCompositeOperation = composite;
    target.drawImage(soft, 0, 0);
    target.restore();
  };

  const pat = (img: CanvasImageSource | undefined, seed: number): CanvasPattern | null => {
    const p = img ? material(ctx, img, S, seed) : null;
    // Le motif est en pixels du canevas : on annule l'échelle du monde.
    p?.setTransform(new DOMMatrix([1 / S, 0, 0, 1 / S, 0, 0]));
    return p;
  };
  const grass = pat(sources.grass, 1);
  const meadow = pat(sources.meadow, 2);
  const sand = pat(sources.sand, 3);
  const rock = pat(sources.rock, 4);
  const dryGrass = season.winter ? null : pat(sources.dry, 6);
  const lushGrass = season.winter ? null : pat(sources.lush, 7);

  const slope = (x: number, y: number): boolean => {
    const e = state.elevation;
    if (!e) return false;
    const R = W + 1;
    const h = e[y * R + x];
    return e[y * R + x + 1] !== h || e[(y + 1) * R + x] !== h || e[(y + 1) * R + x + 1] !== h;
  };

  // 1. Herbe partout sur la terre (bord net : la côte est dessinée après).
  layer(grass, (x, y) => (water(x, y) ? 0 : 1), 0);
  // 2. Grandes taches de couleur : herbe sèche dorée, herbe grasse, (automne : rousse).
  const dry = season.winter ? "#ffffff" : season.autumn ? "#c07a30" : "#c9a54e";
  layer(
    dryGrass && !season.autumn ? dryGrass : dry,
    (x, y) => {
      if (water(x, y)) return 0;
      const n = hash2(x >> 3, (y >> 3) + 11) * 0.7 + hash2(x >> 2, (y >> 2) + 3) * 0.3;
      return n > 0.55 ? (n - 0.55) * (season.autumn ? 1.6 : 1.1) : 0;
    },
    34,
    season.winter || (dryGrass && !season.autumn) ? "source-over" : "soft-light",
  );
  layer(
    lushGrass ?? (season.winter ? "#dfe8ee" : "#3d6b24"),
    (x, y) => {
      if (water(x, y)) return 0;
      const n = hash2((x >> 3) + 5, (y >> 3) + 29);
      return n < 0.4 ? (0.4 - n) * 1.4 : 0;
    },
    30,
    lushGrass ? "source-over" : "multiply",
  );
  // 3. Prés fleuris = terres fertiles (cultures, vergers) :
  //    un vert plus riche et profond, bien lisible.
  layer(meadow, (x, y) => (T(x, y) === TERRAIN.Meadow ? 1 : 0), 14);
  if (!season.winter)
    layer("rgba(58,112,22,0.55)", (x, y) => (T(x, y) === TERRAIN.Meadow ? 1 : 0), 12);
  // 4. Sous-bois : herbe sombre sous les forêts.
  layer(
    season.winter ? "rgba(90,100,95,0.35)" : "rgba(40,62,22,0.75)",
    (x, y) => (T(x, y) === TERRAIN.Forest ? 1 : 0),
    22,
  );
  // 5. Roche : rochers, montagnes et pentes autour d'elles.
  layer(
    rock,
    (x, y) => {
      const t = T(x, y);
      return t === TERRAIN.Rock || t === TERRAIN.Mountain || t === TERRAIN.Volcano ? 1 : 0;
    },
    8,
  );
  // Pentes du relief : pas de « falaise » peinte (floue, elle faisait des
  // taches sales) ; l'éboulis net du sol (poids « roche ») les habille.
  // 7. Pentes à l'ombre (sud-est) un peu plus sombres.
  if (state.elevation) {
    const e = state.elevation;
    const R = W + 1;
    layer(
      "#1c2410",
      (x, y) => {
        const h = (i: number, j: number): number => e[(y + j) * R + x + i] ?? 0;
        const g =
          (h(1, 0) + h(1, 1) - h(0, 0) - h(0, 1) + h(0, 1) + h(1, 1) - h(0, 0) - h(1, 0)) / 2;
        return g > 0 ? 0.25 * g : 0;
      },
      6,
    );
  }

  // 8. Rivages lisses : on floute le masque de l'eau puis on le seuille, avec
  // un peu de bruit, au lieu de suivre les cases (plus d'escaliers ni de
  // raccords ratés aux angles). La plage est une bande étroite de largeur
  // régulière, l'écume un fin liseré côté eau.
  // Champ « eau » lissé, calculé sur une grille fine (4 points par case) puis
  // lu en bilinéaire : courbe douce, sans les marches du flou du navigateur.
  const SUB = 4;
  const PADT = 4;
  const GW = (W + 2 * PADT) * SUB;
  const GH = (H + 2 * PADT) * SUB;
  const wet = (tx: number, ty: number): boolean =>
    water(Math.min(W - 1, Math.max(0, tx)), Math.min(H - 1, Math.max(0, ty)));
  let grid: Float32Array = new Float32Array(GW * GH);
  for (let gy = 0; gy < GH; gy++)
    for (let gx = 0; gx < GW; gx++)
      grid[gy * GW + gx] = wet(
        Math.floor((gx + 0.5) / SUB - PADT),
        Math.floor((gy + 0.5) / SUB - PADT),
      )
        ? 1
        : 0;
  {
    const sigma = 0.45 * SUB;
    const R = Math.ceil(sigma * 3);
    const k: number[] = [];
    let sum = 0;
    for (let i = -R; i <= R; i++) {
      const v = Math.exp(-(i * i) / (2 * sigma * sigma));
      k.push(v);
      sum += v;
    }
    const kn = k.map((v) => v / sum);
    const pass = (src: Float32Array, horizontal: boolean): Float32Array => {
      const out = new Float32Array(GW * GH);
      for (let y = 0; y < GH; y++)
        for (let x = 0; x < GW; x++) {
          let acc = 0;
          for (let i = -R; i <= R; i++) {
            const xx = horizontal ? Math.min(GW - 1, Math.max(0, x + i)) : x;
            const yy = horizontal ? y : Math.min(GH - 1, Math.max(0, y + i));
            acc += src[yy * GW + xx]! * kn[i + R]!;
          }
          out[y * GW + x] = acc;
        }
      return out;
    };
    grid = pass(pass(grid, true), false);
  }
  const field = (tx: number, ty: number): number => {
    const fx = Math.min(GW - 1.001, Math.max(0, (tx + PADT) * SUB - 0.5));
    const fy = Math.min(GH - 1.001, Math.max(0, (ty + PADT) * SUB - 0.5));
    const x0 = Math.floor(fx);
    const y0 = Math.floor(fy);
    const ax = fx - x0;
    const ay = fy - y0;
    const g = (x: number, y: number): number => grid[y * GW + x]!;
    const top = g(x0, y0) + (g(x0 + 1, y0) - g(x0, y0)) * ax;
    const bot = g(x0, y0 + 1) + (g(x0 + 1, y0 + 1) - g(x0, y0 + 1)) * ax;
    return top + (bot - top) * ay;
  };
  // Cases proches d'un rivage (à 2 cases) : seules à demander le calcul fin.
  const near = new Uint8Array((W + 2 * PADT) * (H + 2 * PADT));
  const NW = W + 2 * PADT;
  for (let ty = -PADT; ty < H + PADT; ty++)
    for (let tx = -PADT; tx < W + PADT; tx++) {
      const me = wet(tx, ty);
      let edge = false;
      for (let dy = -2; dy <= 2 && !edge; dy++)
        for (let dx = -2; dx <= 2 && !edge; dx++) edge = wet(tx + dx, ty + dy) !== me;
      if (edge) near[(ty + PADT) * NW + tx + PADT] = 1;
    }
  const beachImg = new ImageData(cw, ch);
  const waterImg = new ImageData(cw, ch);
  const foamImg = new ImageData(cw, ch);
  const BEACH = 0.3;
  for (let py = 0; py < ch; py++)
    for (let px = 0; px < cw; px++) {
      const i = (py * cw + px) * 4;
      const wx = px / S + ox;
      const wy = py / S + oy;
      const flat = worldToTileExact(wx, wy);
      const tx = Math.floor(flat.x);
      const ty = Math.floor(flat.y);
      if (tx < -PADT || ty < -PADT || tx >= W + PADT || ty >= H + PADT) continue;
      if (!near[(ty + PADT) * NW + tx + PADT]) {
        if (wet(tx, ty)) waterImg.data[i + 3] = 255;
        continue;
      }
      // Le rivage ondule : on lit le champ un peu à côté (déformation douce),
      // ce qui casse les côtes droites sans couper les rivières étroites.
      const v = field(
        flat.x +
          (smoothNoise(flat.x * 0.45, flat.y * 0.45, 5) - 0.5) * 0.9 +
          (smoothNoise(flat.x * 1.6, flat.y * 1.6, 11) - 0.5) * 0.25,
        flat.y +
          (smoothNoise(flat.x * 0.45, flat.y * 0.45, 7) - 0.5) * 0.9 +
          (smoothNoise(flat.x * 1.6, flat.y * 1.6, 13) - 0.5) * 0.25,
      );
      const t = 0.5 + (smoothNoise(wx / 24, wy / 12, 9) - 0.5) * 0.06;
      // Rampe large : le shader la resserre (bord net mais sans escalier).
      const wa = Math.min(1, Math.max(0, (v - t) / 0.12 + 0.5));
      waterImg.data[i + 3] = Math.round(wa * 255);
      // Largeur de plage variable : anses de sable et bouts de rivage herbeux.
      const bw = BEACH * (0.45 + 1.1 * smoothNoise(wx / 70, wy / 35, 21));
      const ba = Math.min(1, Math.max(0, (v - (t - bw)) / 0.1)) * (1 - wa);
      beachImg.data[i + 3] = Math.round(ba * 255);
      const fd = Math.abs(v - (t + 0.05));
      if (fd < 0.035) {
        foamImg.data[i] = 255;
        foamImg.data[i + 1] = 255;
        foamImg.data[i + 2] = 250;
        foamImg.data[i + 3] = Math.round((1 - fd / 0.035) * 150);
      }
    }
  const fromImage = (img: ImageData): HTMLCanvasElement => {
    const [c, x] = make();
    x.putImageData(img, 0, 0);
    return c;
  };
  const beachMask = fromImage(beachImg);
  // Sable de la plage.
  if (sand) {
    const [soft, sc] = make();
    sc.setTransform(1, 0, 0, 1, 0, 0);
    sc.drawImage(beachMask, 0, 0);
    sc.globalCompositeOperation = "source-in";
    sc.setTransform(S, 0, 0, S, -ox * S, -oy * S);
    sc.fillStyle = sand;
    sc.fillRect(ox, oy, cw / S, ch / S);
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(soft, 0, 0);
    ctx.restore();
  }
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  // L'eau : on découpe le sol (l'océan de fond se voit au travers).
  ctx.globalCompositeOperation = "destination-out";
  ctx.drawImage(fromImage(waterImg), 0, 0);
  // Écume sur le bord de l'eau.
  ctx.globalCompositeOperation = "source-over";
  ctx.drawImage(fromImage(foamImg), 0, 0);
  ctx.restore();

  // Poids des matières pour le grain net (shader du sol).
  const [weights, wctx] = make();
  wctx.save();
  wctx.setTransform(1, 0, 0, 1, 0, 0);
  wctx.fillStyle = "#000";
  wctx.fillRect(0, 0, cw, ch);
  wctx.restore();
  const isRock = (x: number, y: number): boolean => {
    const t = T(x, y);
    return (
      t === TERRAIN.Rock ||
      t === TERRAIN.Mountain ||
      t === TERRAIN.Volcano ||
      (!water(x, y) && slope(x, y))
    );
  };
  layer("#ff0000", (x, y) => (isRock(x, y) ? 1 : 0), 24, "lighter", wctx);
  // Plage : le grain net du sable suit la même bande que la peinture.
  {
    const [g, gc] = make();
    gc.setTransform(1, 0, 0, 1, 0, 0);
    gc.drawImage(beachMask, 0, 0);
    gc.globalCompositeOperation = "source-in";
    gc.fillStyle = "#00ff00";
    gc.fillRect(0, 0, cw, ch);
    wctx.save();
    wctx.setTransform(1, 0, 0, 1, 0, 0);
    wctx.globalCompositeOperation = "lighter";
    wctx.drawImage(g, 0, 0);
    wctx.restore();
  }
  layer("#0000ff", (x, y) => (T(x, y) === TERRAIN.Forest ? 1 : 0), 18, "lighter", wctx);

  return { canvas, x: ox, y: oy, scale: S, weights };
}
