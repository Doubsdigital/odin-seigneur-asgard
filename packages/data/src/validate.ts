/**
 * Validation des règles : détecte les erreurs de saisie dans les JSON avant
 * qu'elles ne deviennent des bugs en jeu (ids dupliqués, références cassées…).
 */

import type { Rules } from "@odin/core";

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
  if (!ids.has(rules.roadBuildingId))
    errors.push(`roadBuildingId inconnu : ${rules.roadBuildingId}`);

  if (rules.housingLevels.length === 0) errors.push("Aucun niveau de maison");
  rules.housingLevels.forEach((level, i) => {
    const previous = rules.housingLevels[i - 1];
    if (previous && level.capacity <= previous.capacity) {
      errors.push(`Niveau ${level.id} : la capacité doit augmenter`);
    }
  });

  const taxCount = rules.economy.taxSettings.length;
  if (rules.economy.defaultTaxSetting < 0 || rules.economy.defaultTaxSetting >= taxCount) {
    errors.push("defaultTaxSetting hors limites");
  }
  if (rules.time.ticksPerDay < 1 || rules.time.daysPerMonth < 1 || rules.time.monthsPerYear < 1) {
    errors.push("Calendrier invalide");
  }
  return errors;
}

/** Lève une erreur lisible si les règles sont invalides. */
export function assertValidRules(rules: Rules): Rules {
  const errors = validateRules(rules);
  if (errors.length > 0) throw new Error(`Règles invalides :\n- ${errors.join("\n- ")}`);
  return rules;
}
