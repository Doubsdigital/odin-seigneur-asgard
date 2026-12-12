/**
 * Validation des règles : détecte les erreurs de saisie dans les JSON avant
 * qu'elles ne deviennent des bugs en jeu (ids dupliqués, références cassées…).
 */

import { RESOURCES } from "@odin/core";
import type { Resource, Rules } from "@odin/core";

export function validateRules(rules: Rules): string[] {
  const errors: string[] = [];
  const ids = new Set<string>();

  for (const b of rules.buildings) {
    if (ids.has(b.id)) errors.push(`Bâtiment en double : ${b.id}`);
    ids.add(b.id);
    if (!Number.isInteger(b.size) || b.size < 1) errors.push(`${b.id} : taille invalide`);
    if (b.cost < 0) errors.push(`${b.id} : coût négatif`);
    if (b.employees < 0) errors.push(`${b.id} : ouvriers négatifs`);
    if (b.service && b.service.radius < 1) errors.push(`${b.id} : rayon de service invalide`);
  }

  if (!ids.has(rules.houseBuildingId))
    errors.push(`houseBuildingId inconnu : ${rules.houseBuildingId}`);
  if (rules.eliteHouseBuildingId && !ids.has(rules.eliteHouseBuildingId))
    errors.push(`eliteHouseBuildingId inconnu : ${rules.eliteHouseBuildingId}`);
  if (rules.eliteHouseBuildingId && !rules.housingLevels.some((l) => l.elite))
    errors.push("Domaine de notable sans niveau elite");
  if (!ids.has(rules.roadBuildingId))
    errors.push(`roadBuildingId inconnu : ${rules.roadBuildingId}`);

  if (rules.housingLevels.length === 0) errors.push("Aucun niveau de maison");
  rules.housingLevels.forEach((level, i) => {
    const previous = rules.housingLevels[i - 1];
    if (
      previous &&
      Boolean(previous.elite) === Boolean(level.elite) &&
      level.capacity <= previous.capacity
    ) {
      errors.push(`Niveau ${level.id} : la capacité doit augmenter`);
    }
  });

  const taxCount = rules.economy.taxSettings.length;
  if (rules.economy.defaultTaxSetting < 0 || rules.economy.defaultTaxSetting >= taxCount) {
    errors.push("defaultTaxSetting hors limites");
  }
  const known = new Set(rules.buildings.map((b) => b.id));
  for (const hero of rules.heroes ?? []) {
    if (!known.has(hero.hallId)) errors.push(`Héros ${hero.id} : halle inconnue ${hero.hallId}`);
    for (const r of hero.requirements) {
      if (r.kind === "building" && !known.has(r.building))
        errors.push(`Héros ${hero.id} : bâtiment exigé inconnu ${r.building}`);
      if (r.kind === "favor" && !rules.gods.some((g) => g.id === r.god))
        errors.push(`Héros ${hero.id} : dieu inconnu ${r.god}`);
    }
  }
  const cityIds = new Set<string>();
  for (const c of rules.world.cities) {
    if (cityIds.has(c.id)) errors.push(`Cité du monde en double : ${c.id}`);
    cityIds.add(c.id);
    for (const r of [...Object.keys(c.buys), ...Object.keys(c.sells)]) {
      if (!RESOURCES.includes(r as Resource)) errors.push(`Cité ${c.id} : ressource inconnue ${r}`);
    }
  }
  const wageCount = rules.economy.wageSettings.length;
  if (rules.economy.defaultWageSetting < 0 || rules.economy.defaultWageSetting >= wageCount) {
    errors.push("defaultWageSetting hors limites");
  }
  if (!rules.difficulty.levels.some((d) => d.id === rules.difficulty.default)) {
    errors.push(`Difficulté par défaut inconnue : ${rules.difficulty.default}`);
  }
  for (const d of rules.difficulty.levels) {
    if (d.taxMoodDelta.length !== taxCount)
      errors.push(`Difficulté ${d.id} : taxMoodDelta doit avoir ${taxCount} valeurs`);
    if (d.workforcePercent.length !== wageCount)
      errors.push(`Difficulté ${d.id} : workforcePercent doit avoir ${wageCount} valeurs`);
  }
  if (rules.time.ticksPerDay < 1 || rules.time.daysPerMonth < 1 || rules.time.monthsPerYear < 1) {
    errors.push("Calendrier invalide");
  }
  for (const m of rules.seasons.winterMonths) {
    if (m < 0 || m >= rules.time.monthsPerYear) errors.push(`Mois d'hiver invalide : ${m}`);
  }

  // Références croisées : dieux des temples, entrepôts, objectifs.
  const gods = new Set(rules.gods.map((g) => g.id));
  if (gods.size !== rules.gods.length) errors.push("Dieu en double");
  const stored = new Set(rules.buildings.flatMap((b) => b.storage?.resources ?? []));
  for (const b of rules.buildings) {
    if (b.temple && !gods.has(b.temple.god)) errors.push(`${b.id} : dieu inconnu ${b.temple.god}`);
    if (b.production && !stored.has(b.production.resource)) {
      errors.push(`${b.id} : aucun entrepôt n'accepte ${b.production.resource}`);
    }
    const input = b.production?.input?.resource;
    if (input && !stored.has(input)) errors.push(`${b.id} : aucun entrepôt n'accepte ${input}`);
    for (const g of b.supply?.goods ?? []) {
      if (!stored.has(g)) errors.push(`${b.id} : aucun entrepôt n'accepte ${g}`);
    }
  }
  const monsterIds = new Set(rules.monsters.map((m) => m.id));
  if (monsterIds.size !== rules.monsters.length) errors.push("Monstre en double");
  const lists: Array<[string, Rules["objectives"]]> = [
    ["partie libre", rules.objectives],
    ...(rules.campaign ?? []).map((e): [string, Rules["objectives"]] => [
      `épisode ${e.id}`,
      e.objectives,
    ]),
  ];
  const episodeIds = new Set((rules.campaign ?? []).map((e) => e.id));
  if (episodeIds.size !== (rules.campaign ?? []).length) errors.push("Épisode en double");
  for (const [where, objectives] of lists) checkObjectives(where, objectives);
  return errors;

  function checkObjectives(where: string, objectives: Rules["objectives"]): void {
    const objectiveIds = new Set<string>();
    for (const o of objectives) {
      if (objectiveIds.has(o.id)) errors.push(`${where} : objectif en double : ${o.id}`);
      objectiveIds.add(o.id);
      if (o.kind === "favor" && !gods.has(o.god)) errors.push(`Objectif ${o.id} : dieu inconnu`);
      if (o.kind === "building" && !ids.has(o.building)) {
        errors.push(`Objectif ${o.id} : bâtiment inconnu`);
      }
      if (o.kind === "housingLevel" && !rules.housingLevels[o.level]) {
        errors.push(`Objectif ${o.id} : niveau inconnu`);
      }
    }
  }
}

/** Lève une erreur lisible si les règles sont invalides. */
export function assertValidRules(rules: Rules): Rules {
  const errors = validateRules(rules);
  if (errors.length > 0) throw new Error(`Règles invalides :\n- ${errors.join("\n- ")}`);
  return rules;
}
