/**
 * Sol peint : une seule grande image de la carte, calculée pixel par pixel.
 *
 * Au lieu de losanges unis, le terrain est continu comme dans les city-builders
 * isométriques classiques : grandes taches d'herbe plus sèche ou plus sombre,
 * petit grain, fleurs, rivages arrondis (sable, écume, eau de plus en plus
 * profonde), sous-bois sous les forêts, rochers. Recalculé à chaque saison.
 */

import { Texture } from "pixi.js";
import { TERRAIN } from "@odin/core";
import type { GameState } from "@odin/core";
import { TILE_H, TILE_W, fromView } from "./iso";

const N = 256; // côté de la texture de bruit (répétée)

/** Bruit de valeur fractal, répétable sur N × N. */
function makeNoise(seed: number): Float32Array {
  const out = new Float32Array(N * N);
  let amp = 1;
  let total = 0;
  for (let cell = 64; cell >= 4; cell /= 2) {
    const g = N / cell;
    const lattice = new Float32Array(g * g);
    for (let i = 0; i < lattice.length; i++) {
      let h = Math.imul(i + seed * 7919 + cell * 104729, 2654435761);
      h ^= h >>> 15;
      h = Math.imul(h, 2246822519);
      lattice[i] = ((h ^ (h >>> 13)) >>> 0) / 4294967296;
    }
    for (let y = 0; y < N; y++) {
      const fy = y / cell;
      const y0 = Math.floor(fy);
      const ty = smooth(fy - y0);
      for (let x = 0; x < N; x++) {
        const fx = x / cell;
        const x0 = Math.floor(fx);
        const tx = smooth(fx - x0);
        const a = lattice[(y0 % g) * g + (x0 % g)]!;
        const b = lattice[(y0 % g) * g + ((x0 + 1) % g)]!;
        const c = lattice[((y0 + 1) % g) * g + (x0 % g)]!;
        const d = lattice[((y0 + 1) % g) * g + ((x0 + 1) % g)]!;
        out[y * N + x]! += amp * (a + (b - a) * tx + (c - a + (a - b + d - c) * tx) * ty);
      }
    }
    total += amp;
    amp *= 0.55;
  }
  for (let i = 0; i < out.length; i++) out[i] = out[i]! / total;
  return out;
}

function smooth(t: number): number {
  return t * t * (3 - 2 * t);
}

const NOISE = makeNoise(1);
const NOISE2 = makeNoise(2);

function noise(n: Float32Array, x: number, y: number): number {
  return n[((y & (N - 1)) << 8) | (x & (N - 1))]!;
}

type RGB = [number, number, number];
const rgb = (c: number): RGB => [(c >> 16) & 255, (c >> 8) & 255, c & 255];
const lerp = (a: RGB, b: RGB, t: number): RGB => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

const SUMMER = {
  grassDark: rgb(0x5f7f34),
  grass: rgb(0x7f9b43),
  grassDry: rgb(0xa9a957),
  meadow: rgb(0x8cb84a),
  forest: rgb(0x4a6230),
  rock: rgb(0x8d8b7a),
  rockDark: rgb(0x66675c),
  sand: rgb(0xd8c690),
  wetSand: rgb(0xb3a27a),
  foam: rgb(0xe6efe8),
  shallow: rgb(0x4fa3ad),
  deep: rgb(0x22557f),
};

const WINTER = {
  grassDark: rgb(0xc9d5de),
  grass: rgb(0xe6edf1),
  grassDry: rgb(0xf6f8fa),
  meadow: rgb(0xeef3f5),
  forest: rgb(0xcdd6dc),
  rock: rgb(0xb7bec3),
  rockDark: rgb(0x8f989f),
  sand: rgb(0xe2e7ea),
  wetSand: rgb(0xb9c3c9),
  foam: rgb(0xf4f8fa),
  shallow: rgb(0x8fb6c9),
  deep: rgb(0x4f7a99),
};

const FLOWERS: RGB[] = [rgb(0xf3e27a), rgb(0xffffff), rgb(0xd88ac0), rgb(0x9fb7ee)];

/** Champ lissé (0..1) d'un terrain, interpolé entre les centres des tuiles. */
function field(state: GameState, match: (t: number) => boolean): Float32Array {
  const f = new Float32Array(state.width * state.height);
  for (let i = 0; i < f.length; i++) f[i] = match(state.terrain[i] ?? 0) ? 1 : 0;
  return f;
}

function sample(state: GameState, f: Float32Array, u: number, v: number): number {
  const w = state.width;
  const h = state.height;
  const x0 = Math.max(0, Math.min(w - 1, Math.floor(u)));
  const y0 = Math.max(0, Math.min(h - 1, Math.floor(v)));
  const x1 = Math.min(w - 1, x0 + 1);
  const y1 = Math.min(h - 1, y0 + 1);
  const tx = Math.max(0, Math.min(1, u - x0));
  const ty = Math.max(0, Math.min(1, v - y0));
  const a = f[y0 * w + x0]!;
  const b = f[y0 * w + x1]!;
  const c = f[y1 * w + x0]!;
  const d = f[y1 * w + x1]!;
  return a + (b - a) * tx + (c - a + (a - b + d - c) * tx) * ty;
}

export interface PaintedGround {
  canvas: HTMLCanvasElement;
  /** Position du coin haut-gauche de l'image dans le repère du monde. */
  x: number;
  y: number;
}

export function paintGround(state: GameState, winter: boolean): PaintedGround {
  const W = state.width;
  const H = state.height;
  const left = (-H * TILE_W) / 2;
  const width = ((W + H) * TILE_W) / 2;
  const height = ((W + H) * TILE_H) / 2;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  const img = ctx.createImageData(width, height);
  const data = img.data;
  const P = winter ? WINTER : SUMMER;

  const water = field(state, (t) => t === TERRAIN.Water);
  const forest = field(state, (t) => t === TERRAIN.Forest);
  const rock = field(
    state,
    (t) => t === TERRAIN.Rock || t === TERRAIN.Mountain || t === TERRAIN.Volcano,
  );
  const meadow = field(state, (t) => t === TERRAIN.Meadow);

  for (let py = 0; py < height; py++) {
    for (let px = 0; px < width; px++) {
      const wx = px + left;
      const a = wx / (TILE_W / 2);
      const b = py / (TILE_H / 2);
      const tx = (a + b) / 2;
      const ty = (b - a) / 2;
      if (tx < 0 || ty < 0 || tx >= W || ty >= H) continue;

      // Bruits : grandes taches (échelle /3), grain fin, très fin.
      const big = noise(NOISE, px >> 2, py >> 1);
      const mid = noise(NOISE2, px, py * 2);
      const fine = noise(NOISE, px * 3, py * 5);
      // Carte tournée : on retrouve la tuile réelle sous ce point de la vue.
      const real = fromView(tx, ty);
      const u = real.x - 0.5;
      const v = real.y - 0.5;
      const w = sample(state, water, u, v) + (mid - 0.5) * 0.3;

      let c: RGB;
      if (w > 0.5) {
        const depth = smooth(Math.min(1, (w - 0.5) * 2.2));
        c = lerp(P.shallow, P.deep, depth);
        // Reflets en vaguelettes.
        const ripple = noise(NOISE2, px >> 1, py * 3);
        if (ripple > 0.62) c = lerp(c, P.foam, (ripple - 0.62) * 1.3);
        if (w < 0.54) c = lerp(c, P.foam, (0.54 - w) * 14);
      } else if (w > 0.36) {
        const t = (w - 0.36) / 0.14;
        c = lerp(P.sand, P.wetSand, t * t);
        c = lerp(c, [c[0] * 0.85, c[1] * 0.85, c[2] * 0.85], fine);
      } else {
        // Herbe : du vert sombre à l'herbe sèche selon les grandes taches.
        c =
          big < 0.5
            ? lerp(P.grassDark, P.grass, smooth(big * 2))
            : lerp(P.grass, P.grassDry, smooth((big - 0.5) * 2) * 0.8);
        // Pré fertile : herbe grasse et fleurie.
        const m = sample(state, meadow, u, v);
        if (m > 0) c = lerp(c, P.meadow, Math.min(1, m * (0.8 + mid * 0.4)));
        const f = sample(state, forest, u, v) * (0.75 + mid * 0.5);
        if (f > 0) c = lerp(c, P.forest, Math.min(1, f));
        const r = sample(state, rock, u, v) + (mid - 0.5) * 0.5;
        if (r > 0.35) {
          const stone = lerp(P.rockDark, P.rock, fine);
          c = lerp(c, stone, Math.min(1, (r - 0.35) * 3));
        }
        // Touffes plus sombres et brins clairs.
        const k = 0.84 + fine * 0.3 + (mid - 0.5) * 0.16;
        c = [c[0] * k, c[1] * k, c[2] * k];
        // Sable qui se fond dans l'herbe près du rivage.
        if (w > 0.28) c = lerp(c, P.sand, (w - 0.28) / 0.08);
        if (!winter && r < 0.3 && f < 0.3) {
          const h = (Math.imul((px * 73856093) ^ (py * 19349663), 83492791) >>> 0) % 4000;
          if (h < 3 + m * 40) c = FLOWERS[h % FLOWERS.length]!;
        }
      }
      // Relief doux : pente du grand bruit → ombré (soleil en haut à gauche).
      const slope = noise(NOISE, (px >> 2) - 1, (py >> 1) - 1) - big;
      const light = 1 + slope * 2.2;
      const i = (py * width + px) * 4;
      data[i] = Math.min(255, c[0] * light);
      data[i + 1] = Math.min(255, c[1] * light);
      data[i + 2] = Math.min(255, c[2] * light);
      data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return { canvas, x: left, y: 0 };
}

/** Texture de pavés pour les chemins (répétée dans le repère du monde). */
export function cobbleCanvas(winter: boolean): HTMLCanvasElement {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const base = winter ? "#cfcac1" : "#a8916a";
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);
  // Pierres plates irrégulières, rangées décalées, écrasées en isométrique.
  const rows = 8;
  for (let r = 0; r < rows; r++) {
    const y = (r * size) / rows;
    const offset = (r % 2) * 5;
    for (let x = -offset; x < size; x += 10) {
      const n = noise(NOISE2, x * 7 + r * 31, r * 13);
      const w = 7 + n * 4;
      const tone = winter ? 200 + n * 30 : 150 + n * 45;
      ctx.fillStyle = winter
        ? `rgb(${tone},${tone - 2},${tone - 6})`
        : `rgb(${tone + 25},${tone + 10},${tone - 20})`;
      ctx.beginPath();
      ctx.ellipse(x + w / 2, y + 3.5, w / 2, 3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(0,0,0,0.18)";
      ctx.fillRect(x + 1, y + 6, w - 2, 1);
    }
  }
  return canvas;
}

let grain: Texture | null = null;

/** Grain de peinture (taches claires et sombres semi-transparentes), répété. */
export function grainTexture(): Texture {
  if (grain) return grain;
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const n = noise(NOISE2, x * 2, y * 2) * 0.6 + noise(NOISE, x * 5, y * 7) * 0.4;
      const i = (y * size + x) * 4;
      const v = n > 0.5 ? 255 : 0;
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      img.data[i + 3] = Math.min(255, Math.abs(n - 0.5) * 2 * 120);
    }
  }
  ctx.putImageData(img, 0, 0);
  grain = Texture.from(canvas);
  grain.source.addressMode = "repeat";
  return grain;
}

/** Océan autour de la carte : eau profonde et vaguelettes, répétée à l'infini. */
export function oceanCanvas(winter: boolean): HTMLCanvasElement {
  // 512 × 256 : le bruit (256²) se répète pile au bord, sans couture.
  const w = 512;
  const h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  const img = ctx.createImageData(w, h);
  const P = winter ? WINTER : SUMMER;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const big = noise(NOISE, x >> 1, y);
      let c = lerp(P.deep, [P.deep[0] * 0.9, P.deep[1] * 0.93, P.deep[2] * 0.97], big);
      const ripple = noise(NOISE2, x >> 1, y * 3);
      if (ripple > 0.66) c = lerp(c, P.foam, (ripple - 0.66) * 0.9);
      const i = (y * w + x) * 4;
      img.data[i] = c[0];
      img.data[i + 1] = c[1];
      img.data[i + 2] = c[2];
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas;
}
