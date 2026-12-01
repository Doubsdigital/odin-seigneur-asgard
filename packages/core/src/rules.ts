/**
 * Contrat des règles du jeu.
 *
 * Le cœur ne contient AUCUN chiffre d'équilibrage : tout vient d'un objet `Rules`
 * injecté (fourni par @odin/data). On peut ainsi rééquilibrer, créer des modes
 * ou des mods sans toucher au moteur.
 *
 * Toutes les valeurs sont des entiers (déterminisme).
 */

/** Besoins qu'une maison peut exiger pour évoluer. */
export type Need = "water" | "food" | "health" | "leisure" | "security";

/** Services diffusés par un bâtiment dans un rayon. */
export type ServiceKind = "water" | "market" | "health" | "leisure" | "security";

export type BuildingCategory = "road" | "housing" | "food" | "service" | "civic";

/** "land" : terrain constructible ; "shore" : doit toucher l'eau (pêcherie, port…). */
export type Placement = "land" | "shore";

export interface BuildingRule {
  /** Identifiant stable, utilisé dans les sauvegardes et les clés de traduction. */
  id: string;
  category: BuildingCategory;
  /** Emprise carrée en tuiles (1 = 1×1, 2 = 2×2…). */
  size: number;
  cost: number;
  /** Nombre d'ouvriers nécessaires pour fonctionner à 100 %. */
  employees: number;
  /** Doit toucher une route pour fonctionner / être habité. */
  needsRoad: boolean;
  placement: Placement;
  production?: { resource: "food"; perDay: number };
  service?: { kind: ServiceKind; radius: number };
}

export interface HousingLevelRule {
  id: string;
  capacity: number;
  /** Impôt mensuel par habitant au taux « normal ». */
  taxPerResident: number;
  /** Besoins à satisfaire pour ATTEINDRE ce niveau (et y rester). */
  needs: Need[];
  /** Moral minimum de la cité pour atteindre ce niveau. */
  minMood: number;
  /** Risque d'épidémie de base, en pour-dix-mille par jour. */
  diseaseBase: number;
}

export interface TaxSettingRule {
  id: string;
  /** Multiplicateur en pourcentage appliqué à l'impôt de base. */
  percent: number;
  /** Effet sur le moral cible. */
  mood: number;
}

export interface Rules {
  version: number;
  time: { ticksPerDay: number; daysPerMonth: number; monthsPerYear: number };
  map: { width: number; height: number };
  startingTreasury: number;
  startingMood: number;
  houseBuildingId: string;
  roadBuildingId: string;
  economy: {
    wagePerWorkerPerMonth: number;
    /** Part des habitants en âge de travailler, en %. */
    workforcePercent: number;
    defaultTaxSetting: number;
    taxSettings: TaxSettingRule[];
    bankruptcyThreshold: number;
  };
  food: { residentsPerFoodUnit: number };
  population: {
    immigrationPerDay: number;
    immigrationMinMood: number;
    emigrationBelowMood: number;
    emigrationPercentPerDay: number;
  };
  mood: {
    base: number;
    maxChangePerDay: number;
    unemploymentTolerancePercent: number;
    /** En dessous de cette population active, le chômage ne pèse pas sur le moral (hameau). */
    unemploymentMinWorkforce: number;
    unemploymentMaxPenalty: number;
    fullEmploymentBonus: number;
    faminePenalty: number;
    wellFedBonus: number;
    sicknessPenaltyPerPercent: number;
    sicknessMaxPenalty: number;
    leisureMaxBonus: number;
    unpaidWagesPenalty: number;
    housingLevelBonus: number;
  };
  health: {
    noWaterRisk: number;
    noHealerRisk: number;
    famineRisk: number;
    overcrowdedRisk: number;
    /** Part des habitants qui tombent malades lors d'une épidémie, en %. */
    outbreakPercent: number;
    /** Part des malades qui meurent chaque jour sans guérisseur, en %. */
    deathPercentUntreated: number;
    /** Part des malades guéris chaque jour avec guérisseur, en %. */
    recoveryPercentTreated: number;
    /** Part des malades guéris chaque jour sans guérisseur, en %. */
    recoveryPercentUntreated: number;
  };
  unrest: {
    strikeBelowMood: number;
    strikeEndAboveMood: number;
    strikeStartPerMille: number;
    strikeEndPerMille: number;
    riotBelowMood: number;
    riotPerMille: number;
  };
  housing: {
    /** Jours de manque avant qu'une maison ne régresse. */
    devolveAfterDays: number;
  };
  buildings: BuildingRule[];
  housingLevels: HousingLevelRule[];
}

export function getBuildingRule(rules: Rules, id: string): BuildingRule {
  const rule = rules.buildings.find((b) => b.id === id);
  if (!rule) throw new Error(`Bâtiment inconnu : ${id}`);
  return rule;
}

export function findBuildingRule(rules: Rules, id: string): BuildingRule | undefined {
  return rules.buildings.find((b) => b.id === id);
}

export function getHousingLevel(rules: Rules, level: number): HousingLevelRule {
  const rule = rules.housingLevels[level];
  if (!rule) throw new Error(`Niveau de maison inconnu : ${level}`);
  return rule;
}

export function getTaxSetting(rules: Rules, index: number): TaxSettingRule {
  const rule = rules.economy.taxSettings[index];
  if (!rule) throw new Error(`Taux d'impôt inconnu : ${index}`);
  return rule;
}
