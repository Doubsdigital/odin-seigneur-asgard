/** Création d'une nouvelle partie. */

import { seedToRngState } from "./rng";
import type { Rules } from "./rules";
import { SCHEMA_VERSION } from "./state";
import type { GameState } from "./state";
import { generateTerrain } from "./world/mapgen";

export interface NewGameOptions {
  seed: number;
}

export function createGame(rules: Rules, options: NewGameOptions): GameState {
  const { width, height } = rules.map;
  const rng = { rngState: seedToRngState(options.seed) };
  const terrain = generateTerrain(width, height, rng);

  return {
    schemaVersion: SCHEMA_VERSION,
    seed: options.seed,
    rngState: rng.rngState,
    tick: 0,
    width,
    height,
    terrain,
    occupancy: new Array<number>(width * height).fill(0),
    buildings: [],
    nextBuildingId: 1,
    revision: 0,
    city: {
      treasury: rules.startingTreasury,
      taxSetting: rules.economy.defaultTaxSetting,
      mood: rules.startingMood,
      moodTarget: rules.startingMood,
      foodStock: 0,
      population: 0,
      sick: 0,
      workforce: 0,
      jobs: 0,
      employed: 0,
      unemployed: 0,
      strikingBuildings: 0,
      famine: false,
      lastMonth: { taxes: 0, wages: 0, balance: 0 },
    },
  };
}
