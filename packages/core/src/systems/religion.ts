/**
 * Les dieux d'Asgard.
 *
 * - Chaque temple actif nourrit la faveur de son dieu ; elle s'érode chaque jour,
 *   d'autant plus vite que la cité est grande (il faut bâtir plus de temples).
 * - Une fête (commande `festival`) achète un regain de faveur.
 * - Chaque mois, un dieu très favorable peut bénir la cité, un dieu délaissé
 *   peut la frapper de sa colère (seulement si la cité est assez grande pour
 *   attirer son regard).
 */

import { spawnMonster } from "./monsters";
import { FIRE_LIMIT } from "./fire";
import { godAttacks } from "./divine";
import { chancePerMille, nextInt } from "../rng";
import { getBuildingRule, isRoadType } from "../rules";
import type { DivineEffect, GodRule, Rules } from "../rules";
import { isHouse, sanctuaryRemaining } from "../state";
import type { GameState } from "../state";
import { removeBuilding } from "../commands";
import { refreshRoadAccess } from "./access";
import type { DayContext } from "./context";
import { efficiencyPercent } from "./labour";
import { addStock, takeStock } from "./stock";

export function updateFavor(state: GameState, rules: Rules): void {
  const { maxFavor: max, residentsPerExtraDecay } = rules.religion;
  const extraDecay =
    residentsPerExtraDecay > 0 ? Math.floor(state.city.population / residentsPerExtraDecay) : 0;
  for (const god of rules.gods) {
    let gain = 0;
    for (const b of state.buildings) {
      const rule = getBuildingRule(rules, b.type);
      const sanctuary = rule.sanctuary;
      const perDay =
        rule.temple?.god === god.id
          ? rule.temple.favorPerDay
          : sanctuary?.god === god.id && sanctuaryRemaining(b, rules) === 0
            ? sanctuary.favorPerDay
            : 0;
      if (perDay === 0 || b.onStrike || !b.hasRoad) continue;
      gain += Math.floor((perDay * efficiencyPercent(b, rules)) / 100);
    }
    const favor = (state.gods[god.id] ?? 0) + gain - god.decayPerDay - extraDecay;
    state.gods[god.id] = Math.max(0, Math.min(max, favor));
  }
}

/** Faveur moyenne de tous les dieux (0 à maxFavor). */
export function averageFavor(state: GameState, rules: Rules): number {
  if (rules.gods.length === 0) return 0;
  const total = rules.gods.reduce((s, g) => s + (state.gods[g.id] ?? 0), 0);
  return Math.floor(total / rules.gods.length);
}

export function monthlyDivineEvents(state: GameState, rules: Rules, ctx: DayContext): void {
  const r = rules.religion;
  caprice(state, rules, ctx);
  for (const god of rules.gods) {
    if (god.optional && !worships(state, rules, god.id)) continue;
    const favor = state.gods[god.id] ?? 0;
    if (favor >= god.blessingAbove && chancePerMille(state, r.eventPerMille)) {
      const amount = applyEffect(state, rules, god.blessing, ctx);
      ctx.events.push({ type: "blessing", god: god.id, effect: god.blessing.kind, amount });
    } else if (
      favor <= god.wrathBelow &&
      state.city.population >= r.minPopulationForWrath &&
      chancePerMille(state, r.eventPerMille)
    ) {
      const amount = applyEffect(state, rules, god.wrath, ctx);
      ctx.events.push({ type: "wrath", god: god.id, effect: god.wrath.kind, amount });
      // Comme dans Zeus : le dieu qu'on honorait puis délaisse envoie son monstre,
      // et s'il est furieux, il vient lui-même.
      const betrayed = worships(state, rules, god.id);
      if (betrayed && god.monster && chancePerMille(state, r.wrathMonsterPerMille ?? 0))
        spawnMonster(state, rules, god.monster, ctx, god.id);
      if (
        betrayed &&
        favor <= Math.floor(god.wrathBelow / 2) &&
        state.city.population >= (r.godAttackMinPopulation ?? Number.MAX_SAFE_INTEGER) &&
        chancePerMille(state, r.wrathMonsterPerMille ?? 0)
      )
        godAttacks(state, rules, god.id, ctx);
    }
  }
}

/**
 * Caprices des dieux (Zeus) : même honoré, un dieu se fâche parfois et jette
 * son propre sortilège sur la cité, voire y lâche son monstre.
 */
function caprice(state: GameState, rules: Rules, ctx: DayContext): void {
  const r = rules.religion;
  if (state.city.population < r.minPopulationForWrath || rules.gods.length === 0) return;
  if (!chancePerMille(state, r.capricePerMille ?? 0)) return;
  const god = rules.gods[nextInt(state, rules.gods.length)]!;
  const amount = applyEffect(state, rules, god.wrath, ctx);
  ctx.events.push({ type: "wrath", god: god.id, effect: god.wrath.kind, amount, caprice: true });
  if (god.monster && chancePerMille(state, r.capriceMonsterPerMille ?? 0))
    spawnMonster(state, rules, god.monster, ctx, god.id);
}

/** La cité honore-t-elle ce dieu (un temple ou un sanctuaire à son nom) ? */
export function worships(state: GameState, rules: Rules, god: string): boolean {
  return state.buildings.some((b) => {
    const rule = getBuildingRule(rules, b.type);
    return rule.temple?.god === god || rule.sanctuary?.god === god;
  });
}

/** Applique un effet divin ; renvoie la quantité concernée (or, nourriture, monstres…). */
export function applyEffect(
  state: GameState,
  rules: Rules,
  effect: DivineEffect,
  ctx: DayContext,
): number {
  const city = state.city;
  switch (effect.kind) {
    case "gold":
      city.treasury += effect.amount;
      return effect.amount;
    case "food":
      addStock(state, rules, "food", effect.amount);
      return effect.amount;
    case "warriors":
      state.huscarls += effect.amount;
      return effect.amount;
    case "heal": {
      let healed = 0;
      for (const h of state.buildings) {
        healed += h.sick;
        h.sick = 0;
      }
      return healed;
    }
    case "banish":
    case "slayMonsters": {
      // Les dieux hostiles (Loki) fuient aussi.
      if (effect.kind === "banish") {
        for (const a of state.avatars.filter((x) => x.hostile)) {
          ctx.events.push({ type: "lokiBanished", by: "god" });
          a.until = -1;
        }
        state.avatars = state.avatars.filter((x) => !x.hostile);
      }
      const slain = state.monsters.length;
      for (const m of state.monsters) {
        ctx.events.push({ type: "monsterSlain", monster: m.type, by: "god" });
      }
      state.monstersSlain += slain;
      state.monsters = [];
      return slain;
    }
    case "loseGold": {
      const lost = Math.max(0, Math.floor((city.treasury * effect.percent) / 100));
      city.treasury -= lost;
      return lost;
    }
    case "blight": {
      const lost = Math.floor((city.stock.food * effect.percent) / 100);
      return takeStock(state, rules, "food", lost);
    }
    case "loseHuscarls": {
      const lost = Math.ceil((state.huscarls * effect.percent) / 100);
      state.huscarls -= lost;
      return lost;
    }
    case "storm": {
      if (state.drakkars > 0) state.drakkars--;
      const lost = Math.floor((city.stock.food * effect.percent) / 100);
      return takeStock(state, rules, "food", lost);
    }
    case "sickness": {
      const houses = state.buildings.filter((b) => isHouse(b, rules) && b.residents > 0);
      let hit = 0;
      for (let i = 0; i < effect.houses && houses.length > 0; i++) {
        const h = houses.splice(nextInt(state, houses.length), 1)[0]!;
        h.sick = Math.max(h.sick, Math.ceil(h.residents / 2));
        hit++;
      }
      return hit;
    }
    case "fire": {
      // Le feu couve : sans le passage du guet, ces bâtiments brûleront.
      const targets = state.buildings.filter((b) => {
        const rule = getBuildingRule(rules, b.type);
        return (rule.fireRisk ?? 0) > 0 && !rule.temple;
      });
      let lit = 0;
      for (let i = 0; i < effect.count && targets.length > 0; i++) {
        const b = targets.splice(nextInt(state, targets.length), 1)[0]!;
        b.risk = Math.max(b.risk, FIRE_LIMIT - 5);
        lit++;
      }
      return lit;
    }
    case "lightning": {
      // La foudre épargne les maisons, les chemins et les temples.
      const targets = state.buildings.filter(
        (b) =>
          !isRoadType(rules, b.type) &&
          !isHouse(b, rules) &&
          !getBuildingRule(rules, b.type).temple,
      );
      const target = targets.length > 0 ? targets[nextInt(state, targets.length)] : undefined;
      if (!target) return 0;
      removeBuilding(state, target);
      refreshRoadAccess(state, rules);
      return 1;
    }
  }
}

/** Dieu prêt à abattre un monstre dès son arrivée (faveur suffisante), s'il y en a un. */
export function championGod(state: GameState, rules: Rules): GodRule | undefined {
  return rules.gods.find(
    (g) => g.slaysMonstersAbove !== undefined && (state.gods[g.id] ?? 0) >= g.slaysMonstersAbove,
  );
}
