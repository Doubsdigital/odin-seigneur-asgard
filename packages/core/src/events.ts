/**
 * Événements émis par la simulation.
 *
 * Le cœur ne produit jamais de texte : il émet un type + des paramètres.
 * L'interface traduit avec la clé i18n `event.<type>`.
 */

export type GameEvent =
  | { type: "newMonth"; year: number; month: number; taxes: number; wages: number }
  | { type: "houseEvolved"; buildingId: number; level: number }
  | { type: "houseDevolved"; buildingId: number; level: number }
  | { type: "epidemic"; buildingId: number; sick: number }
  | { type: "deaths"; count: number }
  | { type: "famine" }
  | { type: "famineEnded" }
  | { type: "strikeStarted"; buildings: number }
  | { type: "strikeEnded" }
  | { type: "riot"; buildingId: number; buildingType: string }
  | { type: "riotQuelled"; buildingId: number }
  | { type: "emigration"; count: number }
  | { type: "labourShortage"; missing: number }
  | { type: "highUnemployment"; percent: number }
  | { type: "bankrupt"; treasury: number };

export type GameEventType = GameEvent["type"];
