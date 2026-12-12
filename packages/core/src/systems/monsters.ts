/**
 * Monstres : jötnar, draugar… surgissent au bord de la carte et marchent sur la
 * cité. Arrivés au contact d'un bâtiment, ils le frappent quelques jours puis
 * le détruisent ; repus après quelques ravages, ils repartent.
 *
 * Défense : les bâtiments à `defense` (poste de garde, salle des guerriers)
 * blessent chaque jour les monstres dans leur rayon. Un dieu très favorable
 * (Thor) foudroie le monstre dès son arrivée.
 */

import { chancePerMille, nextInt } from "../rng";
import { getBuildingRule, isWinterMonth, isRoadType } from "../rules";
import type { Rules } from "../rules";
import type { Building, GameState } from "../state";
import { removeBuilding } from "../commands";
import type { GameDate } from "../time";
import { refreshRoadAccess } from "./access";
import type { DayContext } from "./context";
import { efficiencyPercent } from "./labour";
import { championGod } from "./religion";

/** Chaque mois : un monstre peut attaquer une cité assez grande et assez ancienne. */
export function maybeSpawnMonster(
  state: GameState,
  rules: Rules,
  date: GameDate,
  ctx: DayContext,
): void {
  const s = rules.monsterSettings;
  if (
    date.year < (state.scenario.threats.monsters ?? s.firstYear) ||
    state.city.population < s.minPopulation
  )
    return;
  const winter = isWinterMonth(rules, date.month);
  const candidates = rules.monsters.filter((m) => winter || !m.winterOnly);
  if (candidates.length === 0 || !chancePerMille(state, s.attackPerMille)) return;
  const type = candidates[nextInt(state, candidates.length)];
  if (!type) return;

  spawnMonster(state, rules, type.id, ctx);
}

/** Un monstre surgit au bord de la carte (envoyé par un dieu en colère : `god`). */
export function spawnMonster(
  state: GameState,
  rules: Rules,
  typeId: string,
  ctx: DayContext,
  god?: string,
  city?: string,
): void {
  const type = rules.monsters.find((m) => m.id === typeId);
  if (!type) return;
  ctx.events.push({
    type: "monsterAppeared",
    monster: type.id,
    ...(god ? { god } : {}),
    ...(city ? { city } : {}),
  });
  const champion = championGod(state, rules);
  if (champion && champion.id !== god) {
    state.monstersSlain++;
    ctx.events.push({ type: "monsterSlain", monster: type.id, by: "god", god: champion.id });
    return;
  }
  const along = nextInt(state, state.width);
  const last = state.width - 1;
  const spawns: Array<[number, number]> = [
    [along, 0],
    [last, along],
    [along, last],
    [0, along],
  ];
  const [x, y] = spawns[nextInt(state, spawns.length)] ?? [0, 0];
  state.monsters.push({
    id: state.nextMonsterId++,
    type: type.id,
    x,
    y,
    hp: type.hp,
    progress: 0,
    destroyed: 0,
  });
}

/** Chaque tick : déplacement, puis siège et destruction du bâtiment visé. */
export function moveMonsters(state: GameState, rules: Rules, ctx: DayContext): void {
  for (const monster of state.monsters) {
    const rule = rules.monsters.find((m) => m.id === monster.type);
    const target = nearestTarget(state, rules, monster);
    if (!rule || !target) continue;

    const tx = clamp(monster.x, target.x, target.x + target.size - 1);
    const ty = clamp(monster.y, target.y, target.y + target.size - 1);
    if (Math.abs(tx - monster.x) <= 1 && Math.abs(ty - monster.y) <= 1) {
      monster.progress++;
      const toughness = getBuildingRule(rules, target.type).wall ?? 1;
      if (monster.progress < rule.ticksToDestroy * toughness) continue;
      monster.progress = 0;
      monster.destroyed++;
      removeBuilding(state, target);
      refreshRoadAccess(state, rules);
      ctx.events.push({
        type: "monsterDestroyed",
        monster: monster.type,
        buildingType: target.type,
      });
      continue;
    }
    if (state.tick % rule.moveEveryTicks !== 0) continue;
    monster.progress = 0;
    monster.x += Math.sign(tx - monster.x);
    monster.y += Math.sign(ty - monster.y);
  }

  const sated = state.monsters.filter((m) => {
    const rule = rules.monsters.find((r) => r.id === m.type);
    return rule !== undefined && m.destroyed >= rule.maxDestroyed;
  });
  for (const m of sated) ctx.events.push({ type: "monsterLeft", monster: m.type });
  if (sated.length > 0) state.monsters = state.monsters.filter((m) => !sated.includes(m));
}

/** Chaque jour : les défenseurs frappent les monstres à portée. */
export function defendCity(state: GameState, rules: Rules, ctx: DayContext): void {
  if (state.monsters.length === 0) return;
  for (const monster of state.monsters) {
    for (const b of state.buildings) {
      const defense = getBuildingRule(rules, b.type).defense;
      if (!defense || b.onStrike) continue;
      const cx = b.x + Math.floor(b.size / 2);
      const cy = b.y + Math.floor(b.size / 2);
      if (Math.max(Math.abs(cx - monster.x), Math.abs(cy - monster.y)) > defense.radius) continue;
      // Cuir de monstre : les soldats ne l'entament qu'à peine.
      const armor = rules.monsterSettings.armorPercent ?? 100;
      monster.hp -= Math.floor((defense.power * efficiencyPercent(b, rules) * armor) / 10000);
    }
  }
  const slain = state.monsters.filter((m) => m.hp <= 0);
  for (const m of slain) {
    ctx.events.push({ type: "monsterSlain", monster: m.type, by: "warriors" });
  }
  state.monstersSlain += slain.length;
  state.monsters = state.monsters.filter((m) => m.hp > 0);
}

/** Bâtiment (hors chemins et sanctuaires) le plus proche du monstre ; à égalité, le plus ancien. */
export function nearestTarget(
  state: GameState,
  rules: Rules,
  m: { x: number; y: number },
): Building | undefined {
  let best: Building | undefined;
  let bestDistance = Infinity;
  for (const b of state.buildings) {
    // Les sanctuaires résistent aux monstres et aux dieux (Zeus).
    const rule = getBuildingRule(rules, b.type);
    // Les portes (route + rempart) se défendent comme les murs : on les attaque.
    if ((isRoadType(rules, b.type) && !rule.wall) || rule.sanctuary) continue;
    const dx = Math.abs(clamp(m.x, b.x, b.x + b.size - 1) - m.x);
    const dy = Math.abs(clamp(m.y, b.y, b.y + b.size - 1) - m.y);
    const distance = Math.max(dx, dy);
    if (distance < bestDistance) {
      best = b;
      bestDistance = distance;
    }
  }
  return best;
}

export function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}
