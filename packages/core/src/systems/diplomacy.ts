/**
 * Diplomatie (d'après Zeus) : chaque cité du monde a une relation avec nous.
 *
 * - Les cités demandent parfois des marchandises : les livrer à temps rapporte
 *   de l'or et de l'amitié ; les ignorer les vexe.
 * - Un cadeau en or améliore la relation.
 * - Les cités alliées envoient des guerriers quand les pillards débarquent.
 * - La cité rivale (Jomsborg) cesse ses raids si on l'apaise assez.
 * - Chaque mois, les relations reviennent doucement vers leur valeur de départ.
 */

import { chancePerMille, nextInt } from "../rng";
import { RESOURCES, salePrice } from "../rules";
import type { Resource, Rules } from "../rules";
import type { GameState } from "../state";
import type { DayContext } from "./context";
import { godAttacks } from "./divine";
import { spawnMonster } from "./monsters";

function relation(state: GameState, city: string): number {
  return state.world.relations[city] ?? 50;
}

function shift(state: GameState, city: string, delta: number): void {
  state.world.relations[city] = Math.max(0, Math.min(100, relation(state, city) + delta));
}

/** Chaque jour : livraison, délai dépassé, alliances. */
export function diplomacyDay(state: GameState, rules: Rules, ctx: DayContext): void {
  const d = rules.world.diplomacy;
  if (!d) return;
  const world = state.world;
  const req = world.request;
  if (req && world.pendingFulfilled) {
    world.pendingFulfilled = false;
    const city = rules.world.cities.find((c) => c.id === req.city);
    const base = city?.buys[req.resource]?.price ?? 1;
    const gold = Math.floor(
      (req.amount * salePrice(rules, state.city.difficulty, base) * d.rewardPercent) / 100,
    );
    state.city.treasury += gold;
    shift(state, req.city, d.requestGain);
    world.request = null;
    ctx.events.push({ type: "requestFulfilled", city: req.city, gold });
  } else if (req && state.tick >= req.deadline) {
    shift(state, req.city, -d.requestLoss);
    world.request = null;
    ctx.events.push({ type: "requestFailed", city: req.city });
  }
  const allies = rules.world.cities
    .filter((c) => c.attitude !== "rival" && relation(state, c.id) >= d.allyRelation)
    .map((c) => c.id);
  for (const id of allies) {
    if (!world.allies.includes(id)) ctx.events.push({ type: "becameAlly", city: id });
  }
  world.allies = allies;
}

/** Chaque mois : retour vers la relation de départ, nouvelle demande éventuelle. */
export function diplomacyMonth(state: GameState, rules: Rules, ctx: DayContext): void {
  const d = rules.world.diplomacy;
  if (!d) return;
  callsForHelp(state, rules, ctx);
  godsSentByFoes(state, rules, ctx);
  for (const c of rules.world.cities) {
    const start = d.startRelation[c.attitude];
    const now = relation(state, c.id);
    if (now > start) shift(state, c.id, -Math.min(d.driftPerMonth, now - start));
    else if (now < start) shift(state, c.id, Math.min(d.driftPerMonth, start - now));
  }
  if (state.world.request || !chancePerMille(state, d.requestPerMille)) return;
  const askers = rules.world.cities.filter(
    (c) => c.attitude !== "rival" && Object.keys(c.buys).length > 0,
  );
  if (askers.length === 0) return;
  const city = askers[nextInt(state, askers.length)]!;
  const wanted = RESOURCES.filter((r) => city.buys[r]);
  const resource = wanted[nextInt(state, wanted.length)] as Resource;
  const steps = Math.floor((d.requestMax - d.requestMin) / 10) + 1;
  const amount = d.requestMin + nextInt(state, steps) * 10;
  state.world.request = {
    city: city.id,
    resource,
    amount,
    deadline: state.tick + d.requestDays * rules.time.ticksPerDay,
  };
  ctx.events.push({ type: "cityRequest", city: city.id, resource, amount, days: d.requestDays });
}

/** Cité rivale qui envoie les pillards, ou undefined si elle est apaisée. */
export function raidingCity(state: GameState, rules: Rules): string | null | undefined {
  const rival = rules.world.cities.find((c) => c.attitude === "rival");
  if (!rival) return null;
  // Une rivale conquise par nos expéditions ne pille plus.
  if (state.world.vassals?.includes(rival.id)) return undefined;
  const d = rules.world.diplomacy;
  if (d && relation(state, rival.id) >= d.peaceRelation) return undefined;
  return rival.id;
}

export function changeRelation(state: GameState, city: string, delta: number): void {
  shift(state, city, delta);
}

/**
 * Appels à l'aide (Zeus) : une cité amie assiégée demande nos guerriers. Y
 * envoyer une expédition à temps rapporte or et amitié ; l'ignorer la vexe.
 */
function callsForHelp(state: GameState, rules: Rules, ctx: DayContext): void {
  const d = rules.world.diplomacy;
  const h = d?.help;
  if (!d || !h) return;
  const call = state.world.callForHelp;
  if (call) {
    const helping = state.expedition?.help && state.expedition.city === call.city;
    if (state.tick >= call.deadline && !helping) {
      shift(state, call.city, -d.requestLoss);
      state.world.callForHelp = null;
      ctx.events.push({ type: "helpRefused", city: call.city });
    }
    return;
  }
  if (!chancePerMille(state, h.perMille)) return;
  const friends = rules.world.cities.filter(
    (c) => c.attitude !== "rival" && relation(state, c.id) >= d.minRouteRelation,
  );
  if (friends.length === 0) return;
  const city = friends[nextInt(state, friends.length)]!;
  const steps = Math.floor((h.maxStrength - h.minStrength) / 10) + 1;
  const strength = h.minStrength + nextInt(state, steps) * 10;
  state.world.callForHelp = {
    city: city.id,
    strength,
    deadline: state.tick + h.days * rules.time.ticksPerDay,
  };
  ctx.events.push({ type: "callForHelp", city: city.id, strength, days: h.days });
}

/**
 * Une cité fâchée contre nous (ou rivale) prie son dieu de nous punir : il
 * vient en personne ravager la cité, ou envoie son monstre. Les soldats n'y
 * peuvent rien contre un dieu : seuls nos dieux amis l'affrontent en duel.
 */
function godsSentByFoes(state: GameState, rules: Rules, ctx: DayContext): void {
  const g = rules.world.diplomacy?.godSend;
  if (!g || state.city.population < g.minPopulation) return;
  const foes = rules.world.cities.filter(
    (c) =>
      c.god &&
      !(state.world.vassals ?? []).includes(c.id) &&
      (c.attitude === "rival" || relation(state, c.id) < g.belowRelation),
  );
  for (const c of foes) {
    if (!chancePerMille(state, g.perMille)) continue;
    const god = rules.gods.find((x) => x.id === c.god);
    if (!god) continue;
    if (god.monster && nextInt(state, 2) === 0)
      spawnMonster(state, rules, god.monster, ctx, god.id, c.id);
    else godAttacks(state, rules, god.id, ctx, c.id);
    return;
  }
}
