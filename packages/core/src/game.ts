/** Création d'une nouvelle partie. */

import { seedToRngState } from "./rng";
import { RESOURCES } from "./rules";
import { layEntryRoad } from "./world/entry";
import type { Resource, Rules } from "./rules";
import { SCHEMA_VERSION } from "./state";
import type { GameState } from "./state";
import { carvePlateau, generateElevation, generateTerrain } from "./world/mapgen";
import type { MapKind } from "./world/mapgen";

export interface NewGameOptions {
  seed: number;
  /** Id de difficulté ; par défaut celui des règles. */
  difficulty?: string;
  /** Épisode de campagne ; sinon partie libre avec les objectifs des règles. */
  episode?: string;
  /** Type de carte (partie libre) ; fjord par défaut. */
  map?: MapKind;
}

export function createGame(rules: Rules, options: NewGameOptions): GameState {
  const episode = options.episode
    ? rules.campaign?.find((e) => e.id === options.episode)
    : undefined;
  if (options.episode && !episode) throw new Error(`Épisode inconnu : ${options.episode}`);
  const { width, height } = rules.map;
  const rng = { rngState: seedToRngState(options.seed) };
  const terrain = generateTerrain(width, height, rng, options.map ?? "fjord");
  // Relief tiré à part : il ne décale pas le hasard de la partie.
  const reliefRng = { rngState: seedToRngState(options.seed ^ 0x5eed) };
  const plateau = carvePlateau(terrain, width, height, reliefRng, options.map ?? "fjord");
  const elevation = generateElevation(
    terrain,
    width,
    height,
    reliefRng,
    options.map ?? "fjord",
    plateau,
  );
  const stock = Object.fromEntries(
    RESOURCES.map((r) => [r, rules.startingStock[r] ?? 0]),
  ) as Record<Resource, number>;

  const state: GameState = {
    schemaVersion: SCHEMA_VERSION,
    seed: options.seed,
    rngState: rng.rngState,
    tick: 0,
    width,
    height,
    terrain,
    elevation,
    occupancy: new Array<number>(width * height).fill(0),
    buildings: [],
    nextBuildingId: 1,
    revision: 0,
    gods: Object.fromEntries(rules.gods.map((g) => [g.id, rules.religion.startingFavor])),
    walkers: [],
    nextWalkerId: 1,
    monsters: [],
    avatars: [],
    nextAvatarId: 1,
    helpReady: {},
    nextVisit: {},
    pendingHelp: [],
    heroes: [],
    quest: null,
    questsDone: 0,
    pendingQuestStart: false,
    huscarls: 0,
    trainingProgress: 0,
    drakkars: 0,
    drakkarProgress: 0,
    invasion: null,
    invasionsRepelled: 0,
    pendingTribute: false,
    scenario: {
      episode: episode?.id ?? null,
      objectives: episode?.objectives ?? rules.objectives,
      defeatAfterPopulation: episode?.defeatAfterPopulation ?? rules.defeatAfterPopulation,
      threats: episode?.threats ?? {},
    },
    entry: null,
    exit: null,
    world: {
      routes: [...(episode?.startRoutes ?? rules.world.startRoutes ?? [])],
      traded: {},
      orders: {},
      relations: Object.fromEntries(
        rules.world.cities.map((c) => [
          c.id,
          rules.world.diplomacy?.startRelation[c.attitude] ?? 50,
        ]),
      ),
      request: null,
      allies: [],
    },
    nextMonsterId: 1,
    animals: [],
    nextAnimalId: 1,
    regrowth: [],
    monstersSlain: 0,
    peakPopulation: 0,
    objectivesDone: [],
    outcome: "playing",
    city: {
      treasury: episode?.startingTreasury ?? rules.startingTreasury,
      taxSetting: rules.economy.defaultTaxSetting,
      wageSetting: rules.economy.defaultWageSetting,
      difficulty: options.difficulty ?? rules.difficulty.default,
      mood: rules.startingMood,
      moodTarget: rules.startingMood,
      stock,
      reserve: { ...stock },
      population: 0,
      elite: 0,
      sick: 0,
      workforce: 0,
      jobs: 0,
      employed: 0,
      unemployed: 0,
      strikingBuildings: 0,
      famine: false,
      cold: false,
      lastMonth: { taxes: 0, wages: 0, trade: 0, balance: 0 },
    },
  };
  layEntryRoad(state, rules);
  return state;
}
