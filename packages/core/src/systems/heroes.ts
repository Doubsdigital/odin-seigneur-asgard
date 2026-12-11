/**
 * Héros et quêtes (d'après Zeus).
 *
 * - Chaque héros a sa halle et ses exigences (population, stocks, bâtiments,
 *   notables, faveur d'un dieu). Quand la halle est bâtie et que tout est
 *   rempli, le héros arrive et reste dans la cité.
 * - Il court abattre les monstres et chasser Loki, bien plus vite que la garde.
 * - Les dieux demandent des quêtes : envoyer tel héros accomplir un exploit
 *   avant une date limite. Il part plusieurs semaines puis revient avec la
 *   récompense (or, faveur). Délai dépassé : le dieu se fâche.
 */

import { chancePerMille, nextInt } from "../rng";
import type { HeroRequirement, HeroRule, Rules } from "../rules";
import type { GameState, HeroState } from "../state";
import type { GameDate } from "../time";
import { accessTiles } from "../world/roads";
import type { DayContext } from "./context";

export function requirementMet(state: GameState, req: HeroRequirement): boolean {
  switch (req.kind) {
    case "population":
      return state.city.population >= req.min;
    case "stock":
      return state.city.stock[req.resource] >= req.min;
    case "building":
      return state.buildings.some((b) => b.type === req.building);
    case "elite":
      return state.city.elite >= req.min;
    case "favor":
      return (state.gods[req.god] ?? 0) >= req.min;
  }
}

function hall(state: GameState, hero: HeroRule) {
  return state.buildings.find((b) => b.type === hero.hallId);
}

/** Chaque jour : arrivées et départs des héros, quêtes (retours, délais). */
export function heroesDay(state: GameState, rules: Rules, ctx: DayContext): void {
  for (const hero of rules.heroes ?? []) {
    const home = hall(state, hero);
    const present = state.heroes.find((h) => h.id === hero.id);
    if (present) {
      // Halle détruite : le héros s'en va (sauf s'il est en expédition).
      if (!home && present.awayUntil === 0) {
        state.heroes = state.heroes.filter((h) => h !== present);
        ctx.events.push({ type: "heroLeft", hero: hero.id });
      }
      continue;
    }
    if (!home || !home.hasRoad) continue;
    if (!hero.requirements.every((r) => requirementMet(state, r))) continue;
    const doors = accessTiles(state, rules, home);
    const x = doors[0] ?? home.x;
    const y = doors[1] ?? home.y;
    state.heroes.push({ id: hero.id, x, y, awayUntil: 0, slain: 0 });
    ctx.events.push({ type: "heroArrived", hero: hero.id });
  }

  const q = rules.quests;
  const quest = state.quest;
  if (!q || !quest) return;
  if (quest.returns > 0 && state.tick >= quest.returns) {
    const hero = state.heroes.find((h) => h.id === quest.hero);
    if (hero) {
      hero.awayUntil = 0;
      const home = rules.heroes?.find((r) => r.id === hero.id);
      const b = home ? hall(state, home) : undefined;
      if (b) {
        const doors = accessTiles(state, rules, b);
        hero.x = doors[0] ?? b.x;
        hero.y = doors[1] ?? b.y;
      }
    }
    state.city.treasury += q.rewardGold;
    state.gods[quest.god] = Math.min(
      rules.religion.maxFavor,
      (state.gods[quest.god] ?? 0) + q.rewardFavor,
    );
    state.questsDone++;
    state.quest = null;
    ctx.events.push({
      type: "questCompleted",
      god: quest.god,
      hero: quest.hero,
      gold: q.rewardGold,
      favor: q.rewardFavor,
    });
    return;
  }
  if (quest.returns === 0 && state.tick >= quest.deadline) {
    state.gods[quest.god] = Math.max(0, (state.gods[quest.god] ?? 0) - q.failFavor);
    state.quest = null;
    ctx.events.push({ type: "questFailed", god: quest.god, hero: quest.hero });
  }
}

/** Chaque mois : un dieu peut demander une quête à un héros présent. */
export function maybeOfferQuest(
  state: GameState,
  rules: Rules,
  date: GameDate,
  ctx: DayContext,
): void {
  const q = rules.quests;
  if (!q || state.quest || date.year < q.firstYear || rules.gods.length === 0) return;
  const ready = state.heroes.filter((h) => h.awayUntil === 0);
  if (ready.length === 0 || !chancePerMille(state, q.perMille)) return;
  const hero = ready[nextInt(state, ready.length)]!;
  const god = rules.gods[nextInt(state, rules.gods.length)]!;
  state.quest = {
    god: god.id,
    hero: hero.id,
    deadline: state.tick + q.deadlineDays * rules.time.ticksPerDay,
    returns: 0,
  };
  ctx.events.push({ type: "questOffered", god: god.id, hero: hero.id, days: q.deadlineDays });
}

/** Chaque tick : les héros présents courent vers les monstres et Loki. */
export function moveHeroes(state: GameState, rules: Rules, ctx: DayContext): void {
  if (state.pendingQuestStart) {
    state.pendingQuestStart = false;
    const quest = state.quest;
    if (quest) ctx.events.push({ type: "questStarted", god: quest.god, hero: quest.hero });
  }
  for (const h of state.heroes) {
    if (h.awayUntil > 0) continue;
    const rule = rules.heroes?.find((r) => r.id === h.id);
    if (!rule) continue;
    const target = nearestFoe(state, h);
    if (!target) continue;
    if (Math.max(Math.abs(target.x - h.x), Math.abs(target.y - h.y)) <= 1) {
      strike(state, h, target, ctx);
      continue;
    }
    if (state.tick % rule.moveEveryTicks !== 0) continue;
    h.x += Math.sign(target.x - h.x);
    h.y += Math.sign(target.y - h.y);
  }
}

type Foe = { kind: "monster" | "loki"; id: number; x: number; y: number };

function nearestFoe(state: GameState, h: HeroState): Foe | undefined {
  let best: Foe | undefined;
  let bestDistance = Infinity;
  const consider = (f: Foe): void => {
    const d = Math.max(Math.abs(f.x - h.x), Math.abs(f.y - h.y));
    if (d < bestDistance) {
      best = f;
      bestDistance = d;
    }
  };
  for (const m of state.monsters) consider({ kind: "monster", id: m.id, x: m.x, y: m.y });
  for (const a of state.avatars) {
    if (a.hostile) consider({ kind: "loki", id: a.id, x: a.x, y: a.y });
  }
  return best;
}

function strike(state: GameState, h: HeroState, foe: Foe, ctx: DayContext): void {
  if (foe.kind === "monster") {
    const m = state.monsters.find((x) => x.id === foe.id);
    if (!m) return;
    state.monsters = state.monsters.filter((x) => x !== m);
    state.monstersSlain++;
    h.slain++;
    ctx.events.push({ type: "monsterSlain", monster: m.type, by: "hero", hero: h.id });
    return;
  }
  state.avatars = state.avatars.filter((a) => a.id !== foe.id);
  ctx.events.push({ type: "lokiBanished", by: "hero", hero: h.id });
}
