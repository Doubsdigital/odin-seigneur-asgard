/** Outils communs aux systèmes qui interrogent les services (sécurité, etc.). */

import { getBuildingRule } from "../rules";
import type { Rules, ServiceKind } from "../rules";
import { doubledCenter } from "../state";
import type { Building, GameState } from "../state";
import { efficiencyPercent } from "./labour";

export const MIN_EFFICIENCY_FOR_SERVICE = 50;

export function providesService(b: Building, rules: Rules, kind?: ServiceKind): boolean {
  const rule = getBuildingRule(rules, b.type);
  if (!rule.service || b.onStrike) return false;
  if (kind && rule.service.kind !== kind) return false;
  return efficiencyPercent(b, rules) >= MIN_EFFICIENCY_FOR_SERVICE;
}

export function withinRadius(a: Building, b: Building, radius: number): boolean {
  const ca = doubledCenter(a);
  const cb = doubledCenter(b);
  return Math.max(Math.abs(ca.cx2 - cb.cx2), Math.abs(ca.cy2 - cb.cy2)) <= radius * 2;
}

/** Le bâtiment est-il dans le rayon d'un service actif de ce type ? */
export function isCoveredBy(
  state: GameState,
  rules: Rules,
  target: Building,
  kind: ServiceKind,
): boolean {
  return state.buildings.some((p) => {
    if (!providesService(p, rules, kind)) return false;
    const radius = getBuildingRule(rules, p.type).service?.radius ?? 0;
    return withinRadius(p, target, radius);
  });
}
