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
import { footprint, tileToWorld } from "./iso";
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
  const cliff = pat(sources.cliff, 5) ?? rock;
  const dryGrass = season.winter ? null : pat(sources.dry, 6);
  const lushGrass = season.winter ? null : pat(sources.lush, 7);

  const slope = (x: number, y: number): boolean => {
    const e = state.elevation;
    if (!e) return false;
    const R = W + 1;
    const h = e[y * R + x];
    return e[y * R + x + 1] !== h || e[(y + 1) * R + x] !== h || e[(y + 1) * R + x + 1] !== h;
  };
  const nearWater = (x: number, y: number, r: number): boolean => {
    for (let dy = -r; dy <= r; dy++)
      for (let dx = -r; dx <= r; dx++)
        if (Math.abs(dx) + Math.abs(dy) <= r && water(x + dx, y + dy)) return true;
    return false;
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
  // Pentes du relief : éboulis et parois (image « falaise » si elle existe).
  layer(cliff, (x, y) => (!water(x, y) && slope(x, y) ? 1 : 0), 16);
  // 6. Plages au bord de l'eau, plus larges en anses.
  layer(
    sand,
    (x, y) => {
      if (water(x, y)) return 0;
      if (nearWater(x, y, 1)) return 1;
      return hash2(x >> 2, (y >> 2) + 57) > 0.55 && nearWater(x, y, 2) ? 0.8 : 0;
    },
    10,
  );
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

  // 8. Côtes naturelles : le rivage ne suit plus les cases. Il avance en
  // petites pointes de sable et recule en anses (bruit doux le long de la
  // côte), puis reçoit le liseré de rochers clairs des rivages de Zeus.
  // [x0, y0, x1, y1, nx, ny] : arête terre/eau et direction de l'eau.
  const edges: Array<[number, number, number, number, number, number]> = [];
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      if (water(x, y)) continue;
      if (water(x + 1, y)) edges.push([x + 1, y, x + 1, y + 1, 1, 0]);
      if (water(x - 1, y)) edges.push([x, y, x, y + 1, -1, 0]);
      if (water(x, y + 1)) edges.push([x, y + 1, x + 1, y + 1, 0, 1]);
      if (water(x, y - 1)) edges.push([x, y, x + 1, y, 0, -1]);
    }
  const offset = (tx: number, ty: number): number =>
    (smoothNoise(tx * 0.8, ty * 0.8, 5) - 0.5) * 1.15 +
    (smoothNoise(tx * 2.3, ty * 2.3, 9) - 0.5) * 0.3;
  const STEPS = 8;
  /** Points du rivage d'une arête, décalés de `f(décalage)` vers l'eau. */
  const shore = (
    e: (typeof edges)[number],
    f: (d: number) => number,
  ): Array<{ x: number; y: number }> => {
    const [ax, ay, bx, by, nx, ny] = e;
    const pts = [];
    for (let k = 0; k <= STEPS; k++) {
      const u = k / STEPS;
      const tx = ax + (bx - ax) * u;
      const ty = ay + (by - ay) * u;
      const d = f(offset(tx, ty));
      pts.push(tileToWorld(tx + nx * d, ty + ny * d));
    }
    return pts;
  };
  const strip = (
    e: (typeof edges)[number],
    f: (d: number) => number,
    c: CanvasRenderingContext2D = ctx,
  ): void => {
    const base = shore(e, () => 0);
    const off = shore(e, f).reverse();
    c.moveTo(base[0]!.x, base[0]!.y);
    for (const p of [...base.slice(1), ...off]) c.lineTo(p.x, p.y);
    c.closePath();
  };
  // Pointes de sable sur l'eau.
  ctx.save();
  ctx.fillStyle = sand ?? (season.winter ? "#e8eef2" : "#d9c48e");
  ctx.beginPath();
  for (const e of edges) strip(e, (d) => Math.max(0, d));
  ctx.fill();
  // Anses creusées dans la terre.
  ctx.globalCompositeOperation = "destination-out";
  ctx.fillStyle = "#000";
  ctx.beginPath();
  for (const e of edges) strip(e, (d) => Math.min(0, d));
  ctx.fill();
  ctx.restore();

  const rimLight = season.winter ? "#f6fafc" : "#ece6d4";
  const rimDark = season.winter ? "#b8c6ce" : "#9c937c";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const lines = edges.map((e) => shore(e, (d) => d));
  for (const pass of [0, 1, 2]) {
    if (pass === 0) {
      // Ombre portée du bord sur l'eau.
      ctx.strokeStyle = "rgba(10,40,50,0.16)";
      ctx.lineWidth = 7;
    } else if (pass === 1) {
      ctx.strokeStyle = rimDark;
      ctx.lineWidth = 3.2;
    } else {
      ctx.strokeStyle = rimLight;
      ctx.lineWidth = 1.6;
    }
    ctx.beginPath();
    for (const pts of lines) {
      ctx.moveTo(pts[0]!.x, pts[0]!.y);
      for (const p of pts.slice(1)) ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
  }
  // Petits rochers épars le long du rivage.
  lines.forEach((pts, i) => {
    const e = edges[i]!;
    for (let k = 0; k < 2; k++) {
      const u = hash2(e[0] * 7 + k, e[3] * 13 + e[2]);
      if (u < 0.4) continue;
      const p = pts[Math.round(u * STEPS)]!;
      ctx.fillStyle = rimDark;
      ctx.beginPath();
      ctx.ellipse(p.x, p.y + 1, 3, 1.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = rimLight;
      ctx.beginPath();
      ctx.ellipse(p.x - 0.6, p.y, 2, 1.1, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  });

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
  layer(
    "#00ff00",
    (x, y) => {
      if (water(x, y) || isRock(x, y)) return 0;
      if (nearWater(x, y, 1)) return 1;
      return hash2(x >> 2, (y >> 2) + 57) > 0.55 && nearWater(x, y, 2) ? 0.8 : 0;
    },
    10,
    "lighter",
    wctx,
  );
  // Les pointes de sable gagnées sur l'eau sont du sable aussi.
  wctx.save();
  wctx.globalCompositeOperation = "lighter";
  wctx.fillStyle = "#00ff00";
  wctx.beginPath();
  for (const e of edges) strip(e, (d) => Math.max(0, d) + 0.05, wctx);
  wctx.fill();
  wctx.restore();
  layer("#0000ff", (x, y) => (T(x, y) === TERRAIN.Forest ? 1 : 0), 18, "lighter", wctx);

  return { canvas, x: ox, y: oy, scale: S, weights };
}
