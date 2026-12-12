/**
 * Expéditions outre-mer (d'après les conquêtes de Zeus) : on embarque des
 * huscarls sur des drakkars vers une cité du monde. Après le voyage, la bataille
 * se joue là-bas, soldat par soldat ; victoire : la cité devient vassale et paie
 * un tribut chaque mois (une rivale vassale cesse ses raids). Les survivants
 * rentrent ensuite. Pendant ce temps, la cité est moins bien défendue.
 */

import { getDifficulty } from "../rules";
import type { Rules } from "../rules";
import { nextInt } from "../rng";
import type { GameState } from "../state";
import type { DayContext } from "./context";
import { changeRelation } from "./diplomacy";

function travelTicks(rules: Rules, city: string): number {
  const exp = rules.army!.expedition!;
  const c = rules.world.cities.find((x) => x.id === city)!;
  const home = rules.world.home;
  const dist = Math.hypot(c.x - home.x, c.y - home.y);
  return Math.max(exp.minDays, Math.round(dist * exp.daysPerDistance)) * rules.time.ticksPerDay;
}

/** Durée du voyage aller (jours), pour l'affichage. */
export function expeditionDays(rules: Rules, city: string): number {
  return Math.round(travelTicks(rules, city) / rules.time.ticksPerDay);
}

/** Puissance de la garnison d'une cité du monde. */
export function cityGarrison(rules: Rules, city: string): number {
  const c = rules.world.cities.find((x) => x.id === city);
  if (!c) return 0;
  return c.garrison ?? rules.army?.expedition?.garrison[c.attitude] ?? 0;
}

export function launchExpedition(
  state: GameState,
  rules: Rules,
  city: string,
  huscarls: number,
  drakkars: number,
): void {
  const h = Math.floor(huscarls);
  const d = Math.floor(drakkars);
  state.huscarls -= h;
  state.drakkars -= d;
  const go = travelTicks(rules, city);
  const help = state.world.callForHelp?.city === city;
  state.expedition = {
    city,
    huscarls: h,
    drakkars: d,
    arrives: state.tick + go,
    returns: state.tick + go * 2,
    ...(help ? { help: true } : {}),
  };
}

/** Bataille sur place, soldat par soldat (même règle que la mêlée du rivage). */
function fightAbroad(state: GameState, oursPower: number, theirs: number): number {
  const n = (power: number): number => Math.max(1, Math.min(30, Math.ceil(power / 15)));
  const mine = Array.from({ length: n(oursPower) }, () => 100);
  const foes = Array.from({ length: n(theirs) }, () => 100);
  const atkMine = Math.max(1, Math.round((oursPower * 2) / (3 * mine.length)));
  const atkFoes = Math.max(1, Math.round((theirs * 2) / (3 * foes.length)));
  const hit = (list: number[], atk: number): void => {
    const alive = list.map((hp, i) => (hp > 0 ? i : -1)).filter((i) => i >= 0);
    if (alive.length === 0) return;
    const t = alive[nextInt(state, alive.length)]!;
    list[t] = list[t]! - Math.max(1, Math.floor((atk * (50 + nextInt(state, 101))) / 100));
  };
  for (let round = 0; round < 60; round++) {
    for (const hp of mine) if (hp > 0) hit(foes, atkMine);
    for (const hp of foes) if (hp > 0) hit(mine, atkFoes);
    if (!mine.some((hp) => hp > 0) || !foes.some((hp) => hp > 0)) break;
  }
  const sum = (l: number[]): number => l.reduce((s, hp) => s + Math.max(0, hp), 0);
  const standing = mine.filter((hp) => hp > 0).length;
  // Part de nos combattants encore debout (pour mille), négative en cas de défaite.
  const share = Math.round((standing * 1000) / mine.length);
  const won = foes.every((hp) => hp <= 0) || (standing > 0 && sum(mine) >= sum(foes));
  return won ? Math.max(1, share) : -share;
}

/** Chaque jour : arrivée et bataille, puis retour des survivants. */
export function expeditionDay(state: GameState, rules: Rules, ctx: DayContext): void {
  const e = state.expedition;
  const army = rules.army;
  const exp = army?.expedition;
  if (!e || !army || !exp) return;
  if (e.won === undefined && state.tick >= e.arrives) {
    const power = e.huscarls * army.huscarlPower + e.drakkars * army.drakkarPower;
    // Secours : on combat les pillards qui assiègent la cité amie, pas sa garnison.
    const call = e.help ? state.world.callForHelp : undefined;
    const garrison = call && call.city === e.city ? call.strength : cityGarrison(rules, e.city);
    const result = fightAbroad(state, power, garrison);
    e.won = result > 0;
    const survivors = Math.floor((e.huscarls * Math.abs(result)) / 1000);
    const lost = e.huscarls - survivors;
    e.huscarls = survivors;
    if (e.help) {
      const d = rules.world.diplomacy?.help;
      if (call && call.city === e.city) state.world.callForHelp = null;
      if (e.won && d) {
        changeRelation(state, e.city, d.gain);
        const gold = garrison * d.goldPerStrength;
        state.city.treasury += gold;
        ctx.events.push({ type: "helpGiven", city: e.city, gold, lost });
      } else ctx.events.push({ type: "expeditionLost", city: e.city, lost });
    } else if (e.won) {
      state.world.vassals = [...(state.world.vassals ?? []), e.city];
      ctx.events.push({ type: "expeditionWon", city: e.city, lost });
    } else {
      // Les drakkars qui ont perdu leur équipage sont perdus aussi.
      e.drakkars = Math.min(e.drakkars, Math.ceil(survivors / exp.huscarlsPerDrakkar));
      changeRelation(state, e.city, -exp.relationLoss);
      ctx.events.push({ type: "expeditionLost", city: e.city, lost });
    }
  }
  if (state.tick >= e.returns) {
    state.huscarls += e.huscarls;
    state.drakkars += e.drakkars;
    ctx.events.push({
      type: "expeditionReturned",
      city: e.city,
      huscarls: e.huscarls,
      drakkars: e.drakkars,
    });
    state.expedition = null;
  }
}

/** Chaque mois : tribut des cités vassales. */
export function vassalTribute(state: GameState, rules: Rules, ctx: DayContext): void {
  const exp = rules.army?.expedition;
  const vassals = state.world.vassals ?? [];
  if (!exp || vassals.length === 0) return;
  const level = getDifficulty(rules, state.city.difficulty);
  const each = Math.max(1, Math.round((exp.tributePerMonth * 100) / level.costPercent));
  const gold = each * vassals.length;
  state.city.treasury += gold;
  ctx.events.push({ type: "vassalTribute", gold, cities: vassals.length });
}
