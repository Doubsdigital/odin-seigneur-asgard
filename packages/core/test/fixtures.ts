/**
 * Règles de test minimales, indépendantes de l'équilibrage réel (@odin/data) :
 * les tests du moteur ne cassent pas quand on rééquilibre le jeu.
 */

import { TERRAIN, createGame, step } from "../src";
import type { GameState, Rules } from "../src";

export function testRules(overrides: Partial<Rules> = {}): Rules {
  return {
    version: 1,
    time: { ticksPerDay: 1, daysPerMonth: 10, monthsPerYear: 12 },
    map: { width: 24, height: 24 },
    startingTreasury: 10_000,
    startingMood: 60,
    houseBuildingId: "house",
    roadBuildingId: "road",
    economy: {
      wagePerWorkerPerMonth: 1,
      workforcePercent: 50,
      defaultTaxSetting: 1,
      bankruptcyThreshold: -100,
      taxSettings: [
        { id: "none", percent: 0, mood: 5 },
        { id: "normal", percent: 100, mood: 0 },
        { id: "crushing", percent: 300, mood: -40 },
      ],
    },
    food: { residentsPerFoodUnit: 10 },
    population: {
      immigrationPerDay: 50,
      immigrationMinMood: 40,
      emigrationBelowMood: 30,
      emigrationPercentPerDay: 5,
    },
    mood: {
      base: 50,
      maxChangePerDay: 50,
      unemploymentTolerancePercent: 10,
      unemploymentMinWorkforce: 0,
      unemploymentMaxPenalty: 0, // neutre par défaut ; activé par le test dédié
      fullEmploymentBonus: 5,
      faminePenalty: 20,
      wellFedBonus: 5,
      sicknessPenaltyPerPercent: 1,
      sicknessMaxPenalty: 20,
      leisureMaxBonus: 10,
      unpaidWagesPenalty: 15,
      housingLevelBonus: 0,
    },
    health: {
      noWaterRisk: 0,
      noHealerRisk: 0,
      famineRisk: 0,
      overcrowdedRisk: 0,
      outbreakPercent: 50,
      deathPercentUntreated: 50,
      recoveryPercentTreated: 50,
      recoveryPercentUntreated: 0,
    },
    unrest: {
      strikeBelowMood: 35,
      strikeEndAboveMood: 40,
      strikeStartPerMille: 1000,
      strikeEndPerMille: 1000,
      riotBelowMood: 20,
      riotPerMille: 1000,
    },
    housing: { devolveAfterDays: 3 },
    buildings: [
      {
        id: "road",
        category: "road",
        size: 1,
        cost: 1,
        employees: 0,
        needsRoad: false,
        placement: "land",
      },
      {
        id: "house",
        category: "housing",
        size: 2,
        cost: 5,
        employees: 0,
        needsRoad: true,
        placement: "land",
      },
      {
        id: "farm",
        category: "food",
        size: 2,
        cost: 10,
        employees: 4,
        needsRoad: true,
        placement: "land",
        production: { resource: "food", perDay: 10 },
      },
      {
        id: "dock",
        category: "food",
        size: 1,
        cost: 10,
        employees: 1,
        needsRoad: true,
        placement: "shore",
        production: { resource: "food", perDay: 5 },
      },
      {
        id: "market",
        category: "service",
        size: 1,
        cost: 10,
        employees: 2,
        needsRoad: true,
        placement: "land",
        service: { kind: "market", radius: 6 },
      },
      {
        id: "well",
        category: "service",
        size: 1,
        cost: 5,
        employees: 0,
        needsRoad: false,
        placement: "land",
        service: { kind: "water", radius: 4 },
      },
      {
        id: "healer",
        category: "service",
        size: 1,
        cost: 10,
        employees: 1,
        needsRoad: true,
        placement: "land",
        service: { kind: "health", radius: 6 },
      },
      {
        id: "guard",
        category: "civic",
        size: 1,
        cost: 10,
        employees: 1,
        needsRoad: true,
        placement: "land",
        service: { kind: "security", radius: 6 },
      },
    ],
    housingLevels: [
      { id: "hut", capacity: 10, taxPerResident: 1, needs: [], minMood: 0, diseaseBase: 0 },
      {
        id: "cottage",
        capacity: 20,
        taxPerResident: 2,
        needs: ["water"],
        minMood: 30,
        diseaseBase: 0,
      },
    ],
    ...overrides,
  };
}

/** Partie sur terrain entièrement constructible. */
export function flatGame(rules: Rules, seed = 42): GameState {
  const state = createGame(rules, { seed });
  state.terrain = state.terrain.map(() => TERRAIN.Grass);
  return state;
}

/** Fait avancer la partie de `days` jours. */
export function runDays(state: GameState, rules: Rules, days: number): void {
  for (let i = 0; i < days * rules.time.ticksPerDay; i++) step(state, rules);
}
