/**
 * Vues thématiques (comme les filtres de Zeus) : la cité s'estompe et une
 * colonne au-dessus de chaque bâtiment concerné montre l'état du thème choisi.
 */

import { HOUSE_GOODS, getBuildingRule, isHouse, CULTURE_SERVICES } from "@odin/core";
import type { Building, GameState, Rules, ServiceKind } from "@odin/core";
import type { Graphics } from "pixi.js";
import { TILE_H, TILE_W, tileToWorld } from "./iso";

export const VIEW_MODES = [
  "normal",
  "housing",
  "appeal",
  "food",
  "water",
  "market",
  "health",
  "faith",
  "leisure",
  "security",
  "goods",
  "bath",
  "culture",
  "workers",
  "tax",
  "fire",
  "collapse",
] as const;
export type ViewMode = (typeof VIEW_MODES)[number];

const SERVICE_VIEWS: Partial<Record<ViewMode, ServiceKind>> = {
  water: "water",
  market: "market",
  health: "health",
  faith: "faith",
  leisure: "leisure",
  security: "security",
  bath: "bath",
  tax: "tax",
};

/** Valeur 0–1 d'un bâtiment pour la vue, ou null s'il n'est pas concerné. */
export function viewValue(
  mode: ViewMode,
  b: Building,
  state: GameState,
  rules: Rules,
): number | null {
  const house = isHouse(b, rules);
  const service = SERVICE_VIEWS[mode];
  if (service) {
    if (!house || b.residents === 0) return null;
    // Impôt : la maison paie si le percepteur est passé dans le mois.
    const window = service === "tax" ? rules.time.ticksPerDay * rules.time.daysPerMonth : 0;
    return (b.access[service] ?? -1) > state.tick - window ? 1 : 0;
  }
  switch (mode) {
    case "culture": {
      // Piliers de la culture reçus (sagesse, sagas, jeux) : 0, 1/3, 2/3 ou 1.
      if (!house || b.residents === 0) return null;
      const got = CULTURE_SERVICES.filter((s) => (b.access[s] ?? -1) > state.tick).length;
      return got / CULTURE_SERVICES.length;
    }
    case "appeal":
      if (!house) return null;
      // −20 → 0, +30 → 1.
      return Math.max(0, Math.min(1, (b.appeal + 20) / 50));
    case "housing":
      if (!house || b.residents === 0) return null;
      return (b.level + 1) / rules.housingLevels.length;
    case "food": {
      if (!house || b.residents === 0) return null;
      const daily = Math.ceil(b.residents / rules.food.residentsPerFoodUnit);
      const target = rules.food.pantryDays ?? 20;
      return Math.min(1, b.pantry / daily / target);
    }
    case "goods": {
      // Biens (laine, huile, hydromel) exigés par le niveau suivant : part reçue.
      if (!house || b.residents === 0) return null;
      const next = rules.housingLevels[b.level + 1] ?? rules.housingLevels[b.level];
      const wanted = HOUSE_GOODS.filter(
        (g) => next?.needs.includes(g) || rules.housingLevels[b.level]?.needs.includes(g),
      );
      if (wanted.length === 0) return null;
      return wanted.filter((g) => (b.goods[g] ?? 0) > 0).length / wanted.length;
    }
    case "fire": {
      // Risque d'incendie : vert = sans risque, rouge = va brûler.
      if (b.type === rules.roadBuildingId || !getBuildingRule(rules, b.type).fireRisk) return null;
      return 1 - b.risk / 100;
    }
    case "collapse": {
      // Usure : vert = entretenu, rouge = va s'effondrer.
      if (b.type === rules.roadBuildingId || !getBuildingRule(rules, b.type).collapseRisk)
        return null;
      return 1 - (b.damage ?? 0) / 100;
    }
    case "workers": {
      if (house || b.type === rules.roadBuildingId) return null;
      const employees = getBuildingRule(rules, b.type).employees;
      return employees > 0 ? Math.min(1, b.workers / employees) : null;
    }
    default:
      return null;
  }
}

function colorFor(v: number): number {
  if (v >= 0.66) return 0x5fc35f;
  if (v >= 0.33) return 0xe0b040;
  return 0xd9534f;
}

/** Colonne isométrique (prisme) posée au centre du bâtiment. */
function column(g: Graphics, cx: number, cy: number, height: number, color: number): void {
  const w = TILE_W * 0.16;
  const h = TILE_H * 0.16;
  const top = cy - height;
  g.poly([cx - w, cy, cx, cy + h, cx, top + h, cx - w, top]).fill({ color, alpha: 0.95 });
  g.poly([cx, cy + h, cx + w, cy, cx + w, top, cx, top + h]).fill({
    color: (color & 0xfefefe) >> 1,
    alpha: 0.95,
  });
  g.poly([cx - w, top, cx, top - h, cx + w, top, cx, top + h]).fill({
    color: 0xffffff,
    alpha: 0.6,
  });
}

export function drawViewMode(g: Graphics, mode: ViewMode, state: GameState, rules: Rules): void {
  if (mode === "normal") return;
  const items = state.buildings
    .map((b) => ({ b, v: viewValue(mode, b, state, rules) }))
    .filter((i): i is { b: Building; v: number } => i.v !== null)
    .sort((a, b) => a.b.x + a.b.y - (b.b.x + b.b.y));
  for (const { b, v } of items) {
    const c = tileToWorld(b.x + b.size / 2, b.y + b.size / 2);
    // Socle : l'emprise du bâtiment, teintée.
    column(g, c.x, c.y, 8 + v * 48, colorFor(v));
  }
}
