/**
 * Stock de la cité : les marchandises sont RÉELLEMENT dans les entrepôts et
 * les greniers (`building.goods`), plus la réserve de départ du fondateur.
 *
 * - Un entrepôt plein refuse les porteurs ; un entrepôt détruit perd son contenu.
 * - `city.stock` est un total recalculé (pour l'affichage et les coûts) : on ne
 *   le modifie jamais directement, on passe par `takeStock` / `addStock`.
 */

import { RESOURCES, getBuildingRule } from "../rules";
import type { Resource, Rules } from "../rules";
import type { Building, GameState } from "../state";

/** Total des marchandises d'un bâtiment. */
export function goodsTotal(b: Building): number {
  let total = 0;
  for (const r of RESOURCES) total += b.goods[r] ?? 0;
  return total;
}

/**
 * Place libre pour une ressource dans un entrepôt (0 s'il ne l'accepte pas ou
 * si le joueur l'a refusée).
 * La capacité vaut pour CHAQUE ressource : la pierre ne prend pas la place du bois.
 */
export function storageSpace(rules: Rules, b: Building, resource: Resource): number {
  const storage = getBuildingRule(rules, b.type).storage;
  if (!storage?.resources.includes(resource) || b.refused.includes(resource)) return 0;
  if (storage.capacity === undefined) return Number.MAX_SAFE_INTEGER;
  return Math.max(0, storage.capacity - (b.goods[resource] ?? 0));
}

/** Recalcule `city.stock` = réserve + contenu des entrepôts. */
export function syncStock(state: GameState, rules: Rules): void {
  const stock = state.city.stock;
  for (const r of RESOURCES) stock[r] = state.city.reserve[r];
  for (const b of state.buildings) {
    if (!getBuildingRule(rules, b.type).storage) continue;
    for (const r of RESOURCES) stock[r] += b.goods[r] ?? 0;
  }
}

/** Retire jusqu'à `amount` d'une ressource (réserve puis entrepôts) ; renvoie la quantité prise. */
export function takeStock(
  state: GameState,
  rules: Rules,
  resource: Resource,
  amount: number,
): number {
  let left = Math.max(0, amount);
  const fromReserve = Math.min(left, state.city.reserve[resource]);
  state.city.reserve[resource] -= fromReserve;
  left -= fromReserve;
  for (const b of state.buildings) {
    if (left <= 0) break;
    if (!getBuildingRule(rules, b.type).storage) continue;
    const have = b.goods[resource] ?? 0;
    const taken = Math.min(have, left);
    if (taken > 0) {
      b.goods[resource] = have - taken;
      left -= taken;
    }
  }
  syncStock(state, rules);
  return amount - left;
}

/** Ajoute une ressource dans les entrepôts qui ont de la place ; renvoie ce qui n'a pas pu entrer. */
export function addStock(
  state: GameState,
  rules: Rules,
  resource: Resource,
  amount: number,
): number {
  let left = amount;
  for (const b of state.buildings) {
    if (left <= 0) break;
    const space = storageSpace(rules, b, resource);
    const put = Math.min(space, left);
    if (put > 0) {
      b.goods[resource] = (b.goods[resource] ?? 0) + put;
      left -= put;
    }
  }
  syncStock(state, rules);
  return left;
}

/** Dépose dans un entrepôt précis ; renvoie ce qui n'y rentre pas. */
export function depositInto(
  state: GameState,
  rules: Rules,
  b: Building | undefined,
  resource: Resource,
  amount: number,
): number {
  const put = b ? Math.min(storageSpace(rules, b, resource), amount) : 0;
  if (b && put > 0) b.goods[resource] = (b.goods[resource] ?? 0) + put;
  syncStock(state, rules);
  return amount - put;
}

/** Charrettes d'un entrepôt qu'on vide : unités déplacées par jour et par ressource. */
const EMPTY_PER_DAY = 80;

/** Chaque jour : les entrepôts réglés sur « vider » envoient leur stock vers les autres. */
export function emptyStorages(state: GameState, rules: Rules): void {
  for (const b of state.buildings) {
    if (!b.emptying?.length) continue;
    for (const r of b.emptying) {
      let left = Math.min(b.goods[r] ?? 0, EMPTY_PER_DAY);
      for (const o of state.buildings) {
        if (left <= 0) break;
        if (o === b) continue;
        const put = Math.min(storageSpace(rules, o, r), left);
        if (put <= 0) continue;
        o.goods[r] = (o.goods[r] ?? 0) + put;
        b.goods[r] = (b.goods[r] ?? 0) - put;
        left -= put;
      }
    }
  }
}
