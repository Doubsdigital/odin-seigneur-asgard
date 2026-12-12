/**
 * Événements émis par la simulation.
 *
 * Le cœur ne produit jamais de texte : il émet un type + des paramètres.
 * L'interface traduit avec la clé i18n `event.<type>`.
 */

import type { Resource } from "./rules";

import type { DivineEffect } from "./rules";

export type GameEvent =
  | {
      type: "newMonth";
      year: number;
      month: number;
      taxes: number;
      wages: number;
      trade: number;
    }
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
  | { type: "bankrupt"; treasury: number }
  | { type: "winterStarted" }
  | { type: "winterEnded" }
  | { type: "cold" }
  | { type: "trade"; income: number }
  | { type: "blessing"; god: string; effect: DivineEffect["kind"]; amount: number }
  | { type: "wrath"; god: string; effect: DivineEffect["kind"]; amount: number; caprice?: true }
  | { type: "monsterAppeared"; monster: string; god?: string; city?: string }
  | {
      type: "monsterSlain";
      monster: string;
      by: "warriors" | "god" | "hero";
      god?: string;
      hero?: string;
    }
  | { type: "monsterDestroyed"; monster: string; buildingType: string }
  | { type: "monsterLeft"; monster: string }
  | { type: "objectiveCompleted"; objective: string }
  | { type: "fire"; buildingType: string; x: number; y: number }
  | { type: "fireRisk"; buildingId: number }
  | { type: "collapse"; buildingType: string; x: number; y: number }
  | { type: "collapseRisk"; buildingId: number }
  | { type: "sanctuaryCompleted"; god: string }
  | { type: "godVisit"; god: string }
  | { type: "godHelp"; god: string; effect: DivineEffect["kind"]; amount: number }
  | { type: "lokiAppeared" }
  | { type: "lokiDestroyed"; buildingType: string }
  | { type: "lokiLeft" }
  | { type: "lokiBanished"; by: "god" | "hero"; hero?: string }
  | { type: "heroArrived"; hero: string }
  | { type: "heroLeft"; hero: string }
  | { type: "questOffered"; god: string; hero: string; days: number }
  | { type: "questStarted"; god: string; hero: string }
  | { type: "questCompleted"; god: string; hero: string; gold: number; favor: number }
  | { type: "questFailed"; god: string; hero: string }
  | { type: "huscarlTrained"; total: number }
  | { type: "drakkarBuilt"; total: number }
  | { type: "invasionWarning"; strength: number; days: number; tribute: number; city?: string }
  | { type: "tributePaid"; gold: number }
  | { type: "invasionRepelled"; strength: number; defense: number; lost: number; allies: number }
  | { type: "invasionLost"; strength: number; defense: number; gold: number; burned: number }
  | { type: "cityRequest"; city: string; resource: Resource; amount: number; days: number }
  | { type: "requestFulfilled"; city: string; gold: number }
  | { type: "requestFailed"; city: string }
  | { type: "expeditionWon"; city: string; lost: number }
  | { type: "expeditionLost"; city: string; lost: number }
  | { type: "expeditionReturned"; city: string; huscarls: number; drakkars: number }
  | { type: "vassalTribute"; gold: number; cities: number }
  | { type: "squadJoined"; huscarls: number }
  | { type: "godAttacks"; god: string; city?: string }
  | { type: "callForHelp"; city: string; strength: number; days: number }
  | { type: "helpGiven"; city: string; gold: number; lost: number }
  | { type: "helpRefused"; city: string }
  | { type: "godDuel"; god: string; foe: string; won: boolean }
  | { type: "becameAlly"; city: string }
  | { type: "victory" }
  | { type: "defeat" };

export type GameEventType = GameEvent["type"];
