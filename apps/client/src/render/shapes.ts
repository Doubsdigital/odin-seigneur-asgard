/**
 * Primitives de dessin isométrique, exprimées en coordonnées de TUILE
 * (x, y fractionnaires) et en hauteur en pixels.
 *
 * Convention d'éclairage : la face +y (à gauche à l'écran) est la plus sombre,
 * la face +x (à droite) intermédiaire, le dessus en pleine lumière.
 */

import type { Graphics } from "pixi.js";
import { grainTexture } from "./ground";
import { tileToWorld } from "./iso";
import { shade } from "./palette";

export const LEFT_SHADE = 0.72;
export const RIGHT_SHADE = 0.88;

/** Point du monde pour la tuile (tx, ty) surélevée de `lift` pixels. */
export function pt(tx: number, ty: number, lift = 0): number[] {
  const p = tileToWorld(tx, ty);
  return [p.x, p.y - lift];
}

function poly(g: Graphics, color: number, ...points: number[][]): void {
  const flatPoints = points.flat();
  // Aplat, grain peint par-dessus (repère du monde), contour sombre fin.
  g.poly(flatPoints).fill({ color });
  g.poly(flatPoints).fill({ texture: grainTexture(), textureSpace: "global", alpha: 0.5 });
  g.poly(flatPoints).stroke({ width: 0.6, color: shade(color, 0.55), alpha: 0.7 });
}

/** Losange au sol. */
export function flat(
  g: Graphics,
  x: number,
  y: number,
  w: number,
  d: number,
  color: number,
  lift = 0,
): void {
  poly(g, color, pt(x, y, lift), pt(x + w, y, lift), pt(x + w, y + d, lift), pt(x, y + d, lift));
}

/** Pavé : murs visibles puis dessus. */
export function prism(
  g: Graphics,
  x: number,
  y: number,
  w: number,
  d: number,
  h: number,
  color: number,
  lift = 0,
): void {
  const top = lift + h;
  poly(
    g,
    shade(color, LEFT_SHADE),
    pt(x, y + d, lift),
    pt(x + w, y + d, lift),
    pt(x + w, y + d, top),
    pt(x, y + d, top),
  );
  poly(
    g,
    shade(color, RIGHT_SHADE),
    pt(x + w, y, lift),
    pt(x + w, y + d, lift),
    pt(x + w, y + d, top),
    pt(x + w, y, top),
  );
  poly(g, color, pt(x, y, top), pt(x + w, y, top), pt(x + w, y + d, top), pt(x, y + d, top));
}

/**
 * Toit à deux pans. `ridgeAlongX` : faîtage parallèle à l'axe x (pignon visible
 * à droite), sinon parallèle à l'axe y (pignon visible à gauche).
 */
export function gableRoof(
  g: Graphics,
  x: number,
  y: number,
  w: number,
  d: number,
  base: number,
  rise: number,
  roof: number,
  gable: number,
  ridgeAlongX: boolean,
): void {
  const o = 0.08; // débord du toit
  if (ridgeAlongX) {
    const r1 = pt(x - o, y + d / 2, base + rise);
    const r2 = pt(x + w + o, y + d / 2, base + rise);
    poly(g, shade(roof, 0.8), pt(x - o, y - o, base), pt(x + w + o, y - o, base), r2, r1);
    poly(
      g,
      shade(gable, RIGHT_SHADE),
      pt(x + w, y, base),
      pt(x + w, y + d, base),
      pt(x + w, y + d / 2, base + rise),
    );
    poly(g, roof, pt(x - o, y + d + o, base), pt(x + w + o, y + d + o, base), r2, r1);
    g.moveTo(...(r1 as [number, number]))
      .lineTo(...(r2 as [number, number]))
      .stroke({ width: 1.5, color: shade(roof, 0.55) });
  } else {
    const r1 = pt(x + w / 2, y - o, base + rise);
    const r2 = pt(x + w / 2, y + d + o, base + rise);
    poly(g, shade(roof, 0.8), pt(x - o, y - o, base), pt(x - o, y + d + o, base), r2, r1);
    poly(
      g,
      shade(gable, LEFT_SHADE),
      pt(x, y + d, base),
      pt(x + w, y + d, base),
      pt(x + w / 2, y + d, base + rise),
    );
    poly(g, shade(roof, 0.92), pt(x + w + o, y - o, base), pt(x + w + o, y + d + o, base), r2, r1);
    g.moveTo(...(r1 as [number, number]))
      .lineTo(...(r2 as [number, number]))
      .stroke({ width: 1.5, color: shade(roof, 0.55) });
  }
}

/** Toit en pyramide (tours, églises en bois debout). */
export function pyramidRoof(
  g: Graphics,
  x: number,
  y: number,
  w: number,
  d: number,
  base: number,
  rise: number,
  roof: number,
): void {
  const apex = pt(x + w / 2, y + d / 2, base + rise);
  poly(g, shade(roof, 0.65), pt(x, y, base), pt(x, y + d, base), apex);
  poly(g, shade(roof, 0.8), pt(x, y, base), pt(x + w, y, base), apex);
  poly(g, shade(roof, LEFT_SHADE + 0.08), pt(x, y + d, base), pt(x + w, y + d, base), apex);
  poly(g, shade(roof, RIGHT_SHADE + 0.08), pt(x + w, y, base), pt(x + w, y + d, base), apex);
}

/** Cylindre approximé (puits, tonneaux) : ellipse de côté puis dessus. */
export function cylinder(
  g: Graphics,
  cx: number,
  cy: number,
  radius: number,
  h: number,
  color: number,
  lift = 0,
): void {
  const c = tileToWorld(cx, cy);
  const rx = radius * 32 * 1.41;
  const ry = rx / 2;
  g.rect(c.x - rx, c.y - lift - h, rx * 2, h).fill({ color: shade(color, 0.8) });
  g.ellipse(c.x, c.y - lift, rx, ry).fill({ color: shade(color, 0.8) });
  g.ellipse(c.x, c.y - lift - h, rx, ry).fill({ color });
}

/** Sapin : tronc et deux étages de branches, avec de la neige l'hiver. */
export function pine(
  g: Graphics,
  tx: number,
  ty: number,
  scale: number,
  color: number,
  snowy: boolean,
): void {
  const c = tileToWorld(tx, ty);
  const h = 26 * scale;
  const w = 9 * scale;
  g.rect(c.x - 1.5 * scale, c.y - 5 * scale, 3 * scale, 6 * scale).fill({ color: 0x5a3d26 });
  for (let i = 0; i < 2; i++) {
    const base = c.y - 4 * scale - i * h * 0.32;
    const top = base - h * 0.62;
    const half = w * (1 - i * 0.28);
    g.poly([c.x - half, base, c.x + half, base, c.x, top]).fill({
      color: shade(color, 1 - i * 0.04),
    });
    g.poly([c.x, base, c.x + half, base, c.x, top]).fill({ color: shade(color, 0.82) });
    if (snowy) {
      g.poly([c.x - half * 0.45, top + h * 0.28, c.x + half * 0.45, top + h * 0.28, c.x, top]).fill(
        {
          color: 0xf2f6f8,
        },
      );
    }
  }
}

/** Rocher : polyèdre irrégulier. */
export function boulder(g: Graphics, tx: number, ty: number, scale: number, snowy: boolean): void {
  const c = tileToWorld(tx, ty);
  const s = scale;
  const top = c.y - 12 * s;
  g.poly([
    c.x - 11 * s,
    c.y,
    c.x - 8 * s,
    top + 3 * s,
    c.x - 1 * s,
    top,
    c.x + 1 * s,
    c.y + 2 * s,
  ]).fill({
    color: 0x8d8f8c,
  });
  g.poly([
    c.x + 1 * s,
    c.y + 2 * s,
    c.x - 1 * s,
    top,
    c.x + 8 * s,
    top + 4 * s,
    c.x + 11 * s,
    c.y - 1 * s,
  ]).fill({
    color: 0x6d706d,
  });
  if (snowy)
    g.poly([
      c.x - 8 * s,
      top + 3 * s,
      c.x - 1 * s,
      top,
      c.x + 8 * s,
      top + 4 * s,
      c.x,
      top + 5 * s,
    ]).fill({ color: 0xf2f6f8 });
}

/** Souche laissée par un bûcheron (l'arbre repoussera). */
export function stump(g: Graphics, tx: number, ty: number, snowy: boolean): void {
  cylinder(g, tx, ty, 0.09, 4, 0x7a5233);
  const top = tileToWorld(tx, ty);
  g.ellipse(top.x, top.y - 4, 3.6, 1.8).fill({ color: snowy ? 0xeef3f6 : 0xc49a62 });
}
