/**
 * Dessin d'un bâtiment vu sous un autre angle (carte ou bâtiment tourné).
 *
 * Les dessins des bâtiments ont été conçus vus du sud : leurs morceaux sont
 * tracés de l'arrière vers l'avant, et seules les faces visibles du sud le sont.
 * Sous un autre angle, on enregistre les appels de dessin, puis on :
 * - retire les détails tracés sur une face qui tourne maintenant le dos
 *   (porte, fenêtre…) : leur sens de tracé s'inverse à l'écran ;
 * - retrie les morceaux de l'arrière vers l'avant (sol d'abord).
 */

import type { Graphics } from "pixi.js";

interface Entry {
  rawX: number;
  rawY: number;
  curX: number;
  curY: number;
  depth: number;
  lift: number;
}

interface Op {
  calls: Array<{ name: string; args: unknown[] }>;
  entries: Entry[];
  primitive: boolean;
  key: number;
  ground: boolean;
}

const START = new Set(["poly", "rect", "ellipse", "circle", "moveTo", "roundRect"]);

let ops: Op[] | null = null;
let pending: Entry[] = [];
let solid: { key: number; ground: boolean } | null = null;

export function recording(): boolean {
  return ops !== null;
}

/** Appelé par `pt` pendant l'enregistrement. */
export function logPoint(e: Entry): void {
  if (ops) pending.push(e);
}

/** Les appels faits jusqu'à `endSolid` forment un seul volume (clé de tri commune). */
export function beginSolid(key: number, ground = false): void {
  if (ops) solid = { key, ground };
}

export function endSolid(): void {
  solid = null;
}

function area(points: number[]): number {
  let s = 0;
  for (let i = 0; i < points.length; i += 2) {
    const j = (i + 2) % points.length;
    s += points[i]! * points[j + 1]! - points[j]! * points[i + 1]!;
  }
  return s;
}

/** Dessine `paint` sur `g` en passant par l'enregistreur. */
export function paintRecorded(g: Graphics, paint: (g: Graphics) => void): void {
  ops = [];
  pending = [];
  const list = ops;
  let current: Op | null = null;
  const proxy: Graphics = new Proxy({} as Graphics, {
    get(_target, name) {
      return (...args: unknown[]) => {
        const n = String(name);
        if (START.has(n) || !current) {
          current = {
            calls: [],
            entries: pending,
            primitive: solid !== null,
            key: 0,
            ground: solid?.ground ?? false,
          };
          pending = [];
          if (solid) current.key = solid.key;
          else if (current.entries.length > 0) {
            const es = current.entries;
            current.key = es.reduce((s, e) => s + e.depth, 0) / es.length;
            // Plat posé au sol (tous les points à la même faible hauteur) : dessous.
            const lift = es[0]!.lift;
            current.ground = lift < 8 && es.every((e) => e.lift === lift);
          } else {
            const prev = list[list.length - 1];
            current.key = prev?.key ?? 0;
            current.ground = prev?.ground ?? false;
          }
          list.push(current);
        }
        current.calls.push({ name: n, args });
        return proxy;
      };
    },
  });
  try {
    paint(proxy);
  } finally {
    ops = null;
    pending = [];
    solid = null;
  }

  const order = list
    .map((op, i) => ({ op, i }))
    .sort((a, b) => Number(b.op.ground) - Number(a.op.ground) || a.op.key - b.op.key || a.i - b.i);
  for (const { op } of order) {
    if (!op.primitive && backFacing(op)) continue;
    let target: unknown = g;
    for (const c of op.calls) {
      const fn = (target as Record<string, (...a: unknown[]) => unknown>)[c.name]!;
      target = fn.apply(target, c.args);
    }
  }
}

/** Détail tracé sur une face qui, sous ce nouvel angle, tourne le dos. */
function backFacing(op: Op): boolean {
  const first = op.calls[0];
  if (!first || first.name !== "poly") return false;
  const points = first.args[0] as number[];
  const n = points.length / 2;
  const es = op.entries.slice(-n);
  if (es.length !== n) return false;
  for (let i = 0; i < n; i++) {
    if (
      Math.abs(es[i]!.curX - points[i * 2]!) > 0.01 ||
      Math.abs(es[i]!.curY - points[i * 2 + 1]!) > 0.01
    )
      return false;
  }
  const raw = area(es.flatMap((e) => [e.rawX, e.rawY]));
  const cur = area(points);
  if (Math.abs(raw) < 1) return false;
  return Math.sign(raw) !== Math.sign(cur);
}
