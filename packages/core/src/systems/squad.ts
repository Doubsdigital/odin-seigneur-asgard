/**
 * Troupe de huscarls dirigée par le joueur (comme les bataillons de Zeus) :
 * on la fait marcher sur la carte. Au contact d'un monstre, elle le frappe ;
 * au débarquement des pillards, elle ne combat que si elle est sur place, sinon
 * elle accourt et entre dans la mêlée en renfort.
 */

import type { Rules } from "../rules";
import { nextInt } from "../rng";
import type { Fighter, GameState } from "../state";
import { findWalkPath } from "../world/walk";
import type { DayContext } from "./context";

/** Une case franchie tous les 3 ticks. */
export const SQUAD_STEP_TICKS = 3;
/** Distance (cases) à laquelle la troupe combat au débarquement. */
export const SQUAD_REACH = 4;

/** Point de départ de la troupe : la halle des guerriers, sinon le centre de la carte. */
export function squadHome(state: GameState, rules: Rules): { x: number; y: number } {
  const hall = state.buildings.find((b) => b.type === rules.army?.hall);
  if (hall) return { x: hall.x + Math.floor(hall.size / 2), y: hall.y + hall.size };
  return { x: Math.floor(state.width / 2), y: Math.floor(state.height / 2) };
}

/** Chemin à pied de la troupe jusqu'à (x, y), ou null si inaccessible. */
export function squadPath(state: GameState, rules: Rules, x: number, y: number): number[] | null {
  const from = state.squad ?? squadHome(state, rules);
  return findWalkPath(
    state,
    rules,
    [from.x, from.y],
    (tx, ty) => Math.abs(tx - x) <= 1 && Math.abs(ty - y) <= 1,
    400,
  );
}

function dist(a: { x: number; y: number }, b: { x: number; y: number }): number {
  return Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));
}

/** La troupe est-elle assez près du débarquement pour combattre ? */
export function squadAt(state: GameState, x: number, y: number): boolean {
  return !state.squad || dist(state.squad, { x, y }) <= SQUAD_REACH;
}

/** Chaque tick : marche, combat contre les monstres, renfort dans la mêlée. */
export function updateSquad(state: GameState, rules: Rules, ctx: DayContext): void {
  const sq = state.squad;
  const army = rules.army;
  if (!sq || !army) return;
  if (state.huscarls <= 0) {
    state.squad = null;
    return;
  }
  // Pendant une bataille, les retardataires accourent d'eux-mêmes.
  const b = state.battle;
  if (b && b.end === undefined && b.awaitingSquad && sq.path.length === 0 && dist(sq, b) > 1) {
    sq.path = (squadPath(state, rules, b.x, b.y) ?? []).slice(2);
  }
  if (sq.path.length >= 2 && state.tick % SQUAD_STEP_TICKS === 0) {
    sq.x = sq.path[0]!;
    sq.y = sq.path[1]!;
    sq.path = sq.path.slice(2);
  }
  if (b && b.end === undefined && b.awaitingSquad && dist(sq, b) <= SQUAD_REACH) {
    b.awaitingSquad = false;
    const n = Math.max(1, Math.min(30, Math.ceil((state.huscarls * army.huscarlPower) / 15)));
    const attack = Math.max(1, Math.round((state.huscarls * army.huscarlPower * 2) / (3 * n)));
    const slot0 = b.fighters.filter((f) => f.side === 1).length;
    const reinforcements: Fighter[] = Array.from({ length: n }, (_, i) => ({
      side: 1,
      slot: slot0 + i,
      hp: 100,
      attack,
      hitAt: -1,
    }));
    b.fighters.push(...reinforcements);
    ctx.events.push({ type: "squadJoined", huscarls: state.huscarls });
  }
  // Monstres au contact : la troupe frappe toutes les 5 ticks, le monstre riposte.
  if (state.tick % 5 !== 0) return;
  for (const m of state.monsters) {
    if (dist(sq, m) > 1) continue;
    // Les monstres ont la peau dure : les huscarls les entament à peine et y laissent des hommes.
    const armor = rules.monsterSettings.armorPercent ?? 100;
    m.hp -= Math.max(1, Math.floor((state.huscarls * army.huscarlPower * armor) / 2000));
    if (nextInt(state, 100) < 25) state.huscarls = Math.max(0, state.huscarls - 1);
  }
  const slain = state.monsters.filter((m) => m.hp <= 0);
  for (const m of slain) ctx.events.push({ type: "monsterSlain", monster: m.type, by: "warriors" });
  state.monstersSlain += slain.length;
  if (slain.length > 0) state.monsters = state.monsters.filter((m) => m.hp > 0);
}
