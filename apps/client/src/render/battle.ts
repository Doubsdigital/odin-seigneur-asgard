/**
 * Combats visibles : drakkars des pillards qui approchent pendant l'alerte,
 * puis mêlée au point de débarquement (l'issue est déjà calculée par la
 * simulation ; on la met en scène pendant deux jours).
 */

import { TERRAIN, landingSite, terrainAt } from "@odin/core";
import type { GameState, Rules } from "@odin/core";
import type { Graphics } from "pixi.js";
import { tileToWorld } from "./iso";

const S = 1.8;
const SKIN = 0xe3b98f;

/** Pseudo-hasard stable (0–1). */
const rand = (i: number, k: number): number => {
  const h = Math.imul(i * 374761393 + k * 668265263, 1274126177) >>> 0;
  return (h % 10000) / 10000;
};

/** Direction vers la mer depuis le point de débarquement. */
function seaward(state: GameState, x: number, y: number): [number, number] {
  for (const [dx, dy] of [
    [1, 0],
    [0, 1],
    [-1, 0],
    [0, -1],
  ] as const) {
    if (terrainAt(state, x + dx, y + dy) === TERRAIN.Water) return [dx, dy];
  }
  return [-1, 0];
}

/** Guerrier : casque, bouclier rond aux couleurs de son camp, hache levée. */
function warrior(
  g: Graphics,
  x: number,
  y: number,
  shield: number,
  face: number,
  swing: number,
  fallen: number,
): void {
  if (fallen >= 1) {
    // À terre : corps allongé et bouclier posé.
    g.ellipse(x, y, 7 * S, 2.2 * S).fill({ color: 0x3a2a1e, alpha: 0.85 });
    g.circle(x + 4 * S, y - 1 * S, 2.6 * S).fill({ color: shield });
    return;
  }
  const X = (dx: number): number => x + dx * S * face;
  g.ellipse(x, y, 4.5 * S, 2 * S).fill({ color: 0x000000, alpha: 0.25 });
  g.rect(x - 2 * S, y - 5 * S, 1.6 * S, 5 * S).fill({ color: 0x3a2a1e });
  g.rect(x + 0.6 * S, y - 5 * S, 1.6 * S, 5 * S).fill({ color: 0x3a2a1e });
  g.roundRect(x - 3 * S, y - 12 * S, 6 * S, 8 * S, 2 * S).fill({ color: 0x6a5a48 });
  g.circle(x, y - 14.5 * S, 2.4 * S).fill({ color: SKIN });
  // Casque à nasal.
  g.rect(x - 2.6 * S, y - 17.5 * S, 5.2 * S, 2.2 * S).fill({ color: 0x8a8a90 });
  // Hache qui frappe.
  const a = -1.2 + swing * 1.6;
  const hx = X(3) + Math.cos(a) * 7 * S * face;
  const hy = y - 11 * S + Math.sin(a) * 7 * S;
  g.moveTo(X(3), y - 11 * S)
    .lineTo(hx, hy)
    .stroke({ width: 1.4 * S, color: 0x5a3a20 });
  g.circle(hx, hy, 1.6 * S).fill({ color: 0xc8c8cc });
  // Bouclier rond, côté ennemi.
  g.circle(X(-2.5), y - 9 * S, 3.4 * S).fill({ color: shield });
  g.circle(X(-2.5), y - 9 * S, 1 * S).fill({ color: 0xb8b0a0 });
}

/** Drakkar : coque sombre, voile rayée rouge et blanc, tête de dragon. */
function drakkar(g: Graphics, x: number, y: number, bob: number): void {
  const yy = y + bob;
  g.ellipse(x, yy + 2, 26, 6).fill({ color: 0x1a3a55, alpha: 0.5 });
  g.poly([x - 26, yy - 6, x + 26, yy - 6, x + 18, yy + 2, x - 18, yy + 2]).fill({
    color: 0x4a2e1a,
  });
  g.moveTo(x + 24, yy - 6)
    .lineTo(x + 30, yy - 16)
    .stroke({ width: 3, color: 0x4a2e1a });
  g.rect(x - 1, yy - 34, 2, 28).fill({ color: 0x3a2414 });
  for (let i = 0; i < 4; i++) {
    g.rect(x - 14 + i * 7, yy - 32, 7, 20).fill({ color: i % 2 ? 0xf0ebe0 : 0xb8322a });
  }
  for (let i = 0; i < 5; i++) g.circle(x - 16 + i * 8, yy - 5, 2.6).fill({ color: 0xd9a441 });
}

export function drawBattle(g: Graphics, state: GameState, rules: Rules, now: number): void {
  const day = rules.time.ticksPerDay;
  // Flotte annoncée : les drakkars approchent du rivage.
  const inv = state.invasion;
  if (inv) {
    const site = landingSite(state, rules);
    const [dx, dy] = seaward(state, site.x, site.y);
    const left = Math.max(0, inv.arrives - state.tick) / day;
    const dist = 1.5 + Math.min(22, left * 0.8);
    const ships = Math.min(5, Math.max(1, Math.ceil(inv.strength / 40)));
    for (let i = 0; i < ships; i++) {
      const side = i - (ships - 1) / 2;
      const p = tileToWorld(
        site.x + 0.5 + dx * (dist + (i % 2) * 1.5) - dy * side * 1.6,
        site.y + 0.5 + dy * (dist + (i % 2) * 1.5) + dx * side * 1.6,
      );
      drakkar(g, p.x, p.y, Math.sin(now / 600 + i) * 2);
    }
  }

  // Mêlée au point de débarquement : chaque guerrier suit ses propres points de vie.
  const b = state.battle;
  if (!b?.fighters) return;
  // Après la bataille, les corps restent deux jours sur le rivage.
  if (b.end !== undefined && state.tick > b.end + day * 2) return;
  const [dx, dy] = seaward(state, b.x, b.y);
  const c = { x: b.x + 0.5, y: b.y + 0.5 };
  // Les drakkars échoués restent sur le rivage.
  const beach = tileToWorld(c.x + dx * 1.6, c.y + dy * 1.6);
  drakkar(g, beach.x, beach.y, 0);
  const place = (i: number, side: 1 | -1): { x: number; y: number } => {
    const row = Math.floor(i / 5);
    const col = (i % 5) - 2;
    // Deux lignes face à face, perpendiculaires au rivage.
    const along = col * 0.65 + (rand(i, side) - 0.5) * 0.25;
    const depth = side * (0.45 + row * 0.6) + (rand(i, side + 7) - 0.5) * 0.2;
    return tileToWorld(c.x + dx * depth - dy * along, c.y + dy * depth + dx * along);
  };
  const fighting = b.end === undefined;
  const list = b.fighters.map((f) => {
    const p = place(f.slot, f.side === 0 ? 1 : -1);
    const down = f.hp <= 0 ? 1 : 0;
    const swing =
      fighting && !down ? (Math.sin(now / (175 + f.side * 10) + f.slot * 1.7) + 1) / 2 : 0.3;
    const draw = (): void => {
      warrior(g, p.x, p.y, f.side === 0 ? 0xa8322a : 0x2f5a8a, f.side === 0 ? -1 : 1, swing, down);
      if (down) return;
      // Éclair rouge quand il vient d'encaisser un coup.
      if (fighting && state.tick - f.hitAt <= 1)
        g.circle(p.x, p.y - 12 * S, 6 * S).fill({ color: 0xff3020, alpha: 0.35 });
      // Jauge de vie au-dessus du casque.
      const life = Math.max(0, f.hp) / 100;
      g.rect(p.x - 5 * S, p.y - 22 * S, 10 * S, 1.6 * S).fill({ color: 0x1a1a1a, alpha: 0.6 });
      g.rect(p.x - 5 * S, p.y - 22 * S, 10 * S * life, 1.6 * S).fill({
        color: life > 0.5 ? 0x5ac04a : life > 0.25 ? 0xe0c040 : 0xe04a2a,
      });
    };
    return { y: p.y, draw };
  });
  list.sort((a, z) => a.y - z.y);
  for (const f of list) f.draw();
}

/** Troupe de huscarls dirigée par le joueur : petite colonne avec son étendard. */
export function drawSquad(g: Graphics, state: GameState, now: number): void {
  const sq = state.squad;
  if (!sq || state.huscarls <= 0) return;
  const b = state.battle;
  // Entrée dans la mêlée : ses guerriers sont dessinés avec la bataille.
  if (
    b &&
    b.end === undefined &&
    !b.awaitingSquad &&
    Math.max(Math.abs(sq.x - b.x), Math.abs(sq.y - b.y)) <= 4
  )
    return;
  const marching = sq.path.length > 0;
  const face = marching && sq.path[0]! < sq.x ? -1 : 1;
  const n = Math.min(9, state.huscarls);
  const items: Array<{ x: number; y: number; i: number }> = [];
  for (let i = 0; i < n; i++) {
    const row = Math.floor(i / 3);
    const col = (i % 3) - 1;
    const p = tileToWorld(sq.x + 0.5 + col * 0.28, sq.y + 0.5 + (row - 1) * 0.28);
    items.push({ x: p.x, y: p.y + (marching ? Math.abs(Math.sin(now / 120 + i)) * -1.5 : 0), i });
  }
  items.sort((a, z) => a.y - z.y);
  for (const it of items) warrior(g, it.x, it.y, 0x2f5a8a, face, marching ? 0.2 : 0.5, 0);
  // Étendard au corbeau et nombre de huscarls.
  const c = tileToWorld(sq.x + 0.5, sq.y + 0.5);
  g.rect(c.x - 12 * S, c.y - 34 * S, 1.2 * S, 30 * S).fill({ color: 0x5a3d26 });
  const wave = Math.sin(now / 300) * 1.5 * S;
  g.poly([
    c.x - 11 * S,
    c.y - 34 * S,
    c.x + 1 * S,
    c.y - 31 * S + wave,
    c.x - 11 * S,
    c.y - 26 * S,
  ]).fill({
    color: 0x2f5a8a,
  });
  g.circle(c.x - 7 * S, c.y - 30 * S, 1.6 * S).fill({ color: 0x111111 });
}
