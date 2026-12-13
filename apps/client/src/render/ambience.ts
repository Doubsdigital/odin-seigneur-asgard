/**
 * Ambiance de la carte (purement visuelle, sans effet sur la partie) :
 * petits détails du sol, oiseaux de mer, poissons, ombres de nuages, brume,
 * lumière du jour et de la nuit.
 */

import type { Graphics } from "pixi.js";
import { tileToWorld } from "./iso";
import { hash2 } from "./palette";

/** Détail posé sur une case d'herbe libre : rocher, buisson, fleurs ou tronc couché. */
export type GroundDetail = "rock" | "bush" | "flowers" | "log";

/** Quel détail (ou aucun) pour la case (x, y) ? Environ une case sur huit. */
export function detailAt(x: number, y: number): GroundDetail | null {
  // Regroupés comme dans un vrai paysage : bosquets de buissons, amas de
  // rochers, taches de fleurs… et de grandes étendues d'herbe vides entre eux.
  const c = smoothNoise(x / 6, y / 6, 17);
  const n = hash2(x * 3 + 1, y * 5 + 2);
  const dense = c > 0.6 ? ((c - 0.6) / 0.4) * 0.85 : 0;
  if (n > Math.max(dense, 0.012)) return null;
  // Une matière dominante par groupe, quelques intrus.
  const zone = smoothNoise(x / 9, y / 9, 41);
  const main: GroundDetail =
    zone < 0.3 ? "rock" : zone < 0.55 ? "bush" : zone < 0.8 ? "flowers" : "log";
  if (hash2(y + 9, x + 4) < 0.78) return main;
  return hash2(x + 2, y + 7) < 0.5 ? "bush" : "rock";
}

/** Bruit doux (0–1) : interpolation de valeurs aléatoires sur une grille. */
export function smoothNoise(x: number, y: number, seed: number): number {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = x - x0;
  const fy = y - y0;
  const s = (t: number): number => t * t * (3 - 2 * t);
  const v = (i: number, j: number): number => hash2(x0 + i + seed * 31, y0 + j + seed * 17);
  const a = v(0, 0) + (v(1, 0) - v(0, 0)) * s(fx);
  const b = v(0, 1) + (v(1, 1) - v(0, 1)) * s(fx);
  return a + (b - a) * s(fy);
}

/** Dessin vectoriel d'un détail (le rocher peut aussi venir d'une image). */
export function drawDetail(
  g: Graphics,
  kind: GroundDetail,
  x: number,
  y: number,
  winter: boolean,
  autumn: boolean,
): void {
  const a = hash2(x, y);
  const p = tileToWorld(x + 0.3 + a * 0.4, y + 0.3 + hash2(y, x) * 0.4);
  if (kind === "flowers") {
    if (winter) return;
    const colors = autumn ? [0xd08a3a, 0xb8603a] : [0xf2e45c, 0xffffff, 0xc97adf, 0xe85a5a];
    for (let i = 0; i < 7; i++) {
      const dx = (hash2(x + i, y) - 0.5) * 22;
      const dy = (hash2(y + i, x) - 0.5) * 10;
      g.circle(p.x + dx, p.y + dy, 1.6).fill({ color: colors[i % colors.length]! });
    }
  } else if (kind === "bush") {
    const leaf = winter ? 0xe6edf0 : autumn ? 0xb0702e : 0x3f6a26;
    g.ellipse(p.x, p.y + 1, 9, 3).fill({ color: 0x000000, alpha: 0.18 });
    g.ellipse(p.x - 3, p.y - 4, 6, 5).fill({ color: leaf });
    g.ellipse(p.x + 3, p.y - 5, 6, 5).fill({ color: winter ? 0xf4f8fa : leaf + 0x0a0a04 });
    g.ellipse(p.x, p.y - 8, 5, 4).fill({ color: winter ? 0xffffff : leaf + 0x141408 });
  } else if (kind === "rock") {
    g.ellipse(p.x, p.y + 1, 7, 2.5).fill({ color: 0x000000, alpha: 0.2 });
    g.ellipse(p.x, p.y - 2, 6, 4).fill({ color: winter ? 0xdfe6ea : 0x8a8a84 });
    g.ellipse(p.x - 1.5, p.y - 3.5, 3, 2).fill({ color: winter ? 0xffffff : 0xa8a8a0 });
  } else {
    g.moveTo(p.x - 9, p.y + 1)
      .lineTo(p.x + 8, p.y - 3)
      .stroke({ width: 4, color: winter ? 0xcfd6da : 0x6b4a2c, cap: "round" });
    g.circle(p.x + 8, p.y - 3, 2).fill({ color: 0xc9a46a });
  }
}

/** Oiseaux de mer qui tournent au-dessus de l'eau. */
export function drawGulls(g: Graphics, water: ReadonlyArray<[number, number]>, now: number): void {
  for (let i = 0; i < water.length; i += 9) {
    const [x, y] = water[i]!;
    const c = tileToWorld(x + 0.5, y + 0.5);
    const t = now / 4200 + hash2(x, y) * 6.28;
    const bx = c.x + Math.cos(t) * 46;
    const by = c.y - 50 + Math.sin(t) * 18;
    const flap = Math.sin(now / 160 + i) * 2.5;
    g.moveTo(bx - 6, by - flap)
      .lineTo(bx, by)
      .lineTo(bx + 6, by - flap)
      .stroke({ width: 1.6, color: 0xf4f6f8 });
    // Ombre sur l'eau.
    g.ellipse(bx, c.y + Math.sin(t) * 18, 4, 1.4).fill({ color: 0x000000, alpha: 0.12 });
  }
}

/** Poissons qui sautent : un arc argenté puis des ronds dans l'eau. */
export function drawFish(g: Graphics, water: ReadonlyArray<[number, number]>, now: number): void {
  for (let i = 4; i < water.length; i += 13) {
    const [x, y] = water[i]!;
    const period = 5000 + hash2(y, x) * 4000;
    const phase = ((now + hash2(x, y) * period) % period) / period;
    const c = tileToWorld(x + 0.5, y + 0.5);
    if (phase < 0.12) {
      const k = phase / 0.12;
      const fx = c.x - 8 + k * 16;
      const fy = c.y - Math.sin(k * Math.PI) * 12;
      g.ellipse(fx, fy, 3.5, 1.5).fill({ color: 0xd8e2e8 });
    } else if (phase < 0.4) {
      const k = (phase - 0.12) / 0.28;
      for (const ox of [-8, 8])
        g.ellipse(c.x + ox, c.y, 3 + k * 10, 1.2 + k * 4).stroke({
          width: 1,
          color: 0xffffff,
          alpha: 0.5 * (1 - k),
        });
    }
  }
}

/** Ombres de nuages qui glissent sur toute la carte (au-dessus du décor). */
export function drawCloudShadows(
  g: Graphics,
  bounds: { x: number; y: number; w: number; h: number },
  now: number,
): void {
  for (let i = 0; i < 7; i++) {
    const speed = 0.006 + hash2(i, 3) * 0.004;
    const span = bounds.w + 1200;
    const cx = bounds.x - 600 + ((hash2(i, 1) * span + now * speed) % span);
    const cy = bounds.y + hash2(i, 2) * bounds.h;
    const r = 160 + hash2(i, 4) * 160;
    // Bord flou : ellipses concentriques très légères.
    for (let k = 0; k < 5; k++)
      g.ellipse(cx + k * 9, cy, r * (1 - k * 0.15), r * 0.45 * (1 - k * 0.15)).fill({
        color: 0x0a1420,
        alpha: 0.035,
      });
  }
}

/** Brume qui traîne au ras de l'eau (matin et soir surtout). */
export function drawMist(
  g: Graphics,
  water: ReadonlyArray<[number, number]>,
  now: number,
  strength: number,
): void {
  if (strength <= 0) return;
  for (let i = 2; i < water.length; i += 17) {
    const [x, y] = water[i]!;
    const c = tileToWorld(x + 0.5, y + 0.5);
    const drift = Math.sin(now / 7000 + i) * 30;
    for (let k = 0; k < 3; k++)
      g.ellipse(c.x + drift + k * 20, c.y - 6, 120 - k * 30, 26 - k * 6).fill({
        color: 0xf2f6f8,
        alpha: 0.022 * strength,
      });
  }
}

/** Durée d'une journée (lumière seulement), en millisecondes réelles. */
const DAY_MS = 8 * 60 * 1000;

/**
 * Lumière du moment : un voile coloré sur l'écran (aube rosée, plein jour,
 * soir doré, nuit bleutée) et l'intensité de la nuit (0–1) pour les feux.
 */
export function daylight(now: number): {
  color: number;
  alpha: number;
  night: number;
  mist: number;
} {
  const t = (now % DAY_MS) / DAY_MS; // 0 = aube
  if (t < 0.08) return { color: 0xffb08a, alpha: 0.12 * (1 - t / 0.08), night: 0, mist: 1 };
  if (t < 0.6)
    return { color: 0xffffff, alpha: 0, night: 0, mist: t < 0.2 ? 1 - (t - 0.08) / 0.12 : 0 };
  if (t < 0.72) {
    const k = (t - 0.6) / 0.12;
    return { color: 0xffa040, alpha: 0.14 * Math.sin(k * Math.PI), night: 0, mist: k * 0.6 };
  }
  if (t < 0.78) {
    const k = (t - 0.72) / 0.06;
    return { color: 0x1a2850, alpha: 0.28 * k, night: k, mist: 0.6 };
  }
  if (t < 0.94) return { color: 0x1a2850, alpha: 0.28, night: 1, mist: 0.6 };
  const k = (t - 0.94) / 0.06;
  return { color: 0x1a2850, alpha: 0.28 * (1 - k), night: 1 - k, mist: 0.8 };
}
