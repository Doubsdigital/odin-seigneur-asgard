/**
 * État complet d'une partie.
 *
 * Règle d'or : uniquement des données sérialisables en JSON (pas de Map, de
 * classe ni de fonction). L'état entier peut être sauvegardé, envoyé sur le
 * réseau ou haché pour détecter une désynchronisation.
 */

import type { Need, Resource } from "./rules";

export const SCHEMA_VERSION = 2;

export const TERRAIN = {
  Grass: 0,
  Water: 1,
  Forest: 2,
  Rock: 3,
} as const;
export type Terrain = (typeof TERRAIN)[keyof typeof TERRAIN];

export interface Building {
  id: number;
  type: string;
  /** Coin nord (plus petits x et y) de l'emprise. */
  x: number;
  y: number;
  size: number;
  hasRoad: boolean;
  /** Ouvriers affectés ce jour. */
  workers: number;
  onStrike: boolean;
  /** Maisons uniquement. */
  level: number;
  residents: number;
  sick: number;
  /** Jours consécutifs où les besoins du niveau actuel ne sont pas couverts. */
  neglectDays: number;
  /** Besoins couverts lors du dernier calcul quotidien. */
  needsMet: Need[];
  /** Producteurs : un entrepôt est à portée, les porteurs livrent. */
  delivering: boolean;
}

export interface Monster {
  id: number;
  type: string;
  x: number;
  y: number;
  hp: number;
  /** Ticks passés à frapper le bâtiment visé. */
  progress: number;
  destroyed: number;
}

export interface MonthReport {
  taxes: number;
  wages: number;
  trade: number;
  balance: number;
}

export type Outcome = "playing" | "won" | "lost";

export interface CityState {
  treasury: number;
  taxSetting: number;
  /** Moral de 0 à 100. */
  mood: number;
  /** Moral vers lequel la cité tend (affiché comme tendance). */
  moodTarget: number;
  /** Stock de chaque ressource. */
  stock: Record<Resource, number>;
  population: number;
  sick: number;
  workforce: number;
  jobs: number;
  employed: number;
  unemployed: number;
  strikingBuildings: number;
  famine: boolean;
  /** Des maisons manquent de bois de chauffage (hiver). */
  cold: boolean;
  lastMonth: MonthReport;
}

export interface GameState {
  schemaVersion: number;
  seed: number;
  rngState: number;
  tick: number;
  width: number;
  height: number;
  /** Terrain par tuile, index = y * width + x. */
  terrain: Terrain[];
  /** Id du bâtiment occupant chaque tuile, 0 = libre. */
  occupancy: number[];
  buildings: Building[];
  nextBuildingId: number;
  city: CityState;
  /** Faveur de chaque dieu (0 à maxFavor). */
  gods: Record<string, number>;
  monsters: Monster[];
  nextMonsterId: number;
  monstersSlain: number;
  peakPopulation: number;
  /** Ids des objectifs du scénario déjà atteints. */
  objectivesDone: string[];
  outcome: Outcome;
  /** Incrémenté à chaque changement de bâtiments (utile au rendu). */
  revision: number;
}

export function tileIndex(state: Pick<GameState, "width">, x: number, y: number): number {
  return y * state.width + x;
}

export function inBounds(
  state: Pick<GameState, "width" | "height">,
  x: number,
  y: number,
): boolean {
  return x >= 0 && y >= 0 && x < state.width && y < state.height;
}

export function terrainAt(state: GameState, x: number, y: number): Terrain | undefined {
  if (!inBounds(state, x, y)) return undefined;
  return state.terrain[tileIndex(state, x, y)];
}

export function buildingAt(state: GameState, x: number, y: number): Building | undefined {
  if (!inBounds(state, x, y)) return undefined;
  const id = state.occupancy[tileIndex(state, x, y)];
  if (!id) return undefined;
  return state.buildings.find((b) => b.id === id);
}

export function isHouse(building: Building, houseBuildingId: string): boolean {
  return building.type === houseBuildingId;
}

/** Centre de l'emprise ×2 (reste entier pour les emprises paires). */
export function doubledCenter(b: Pick<Building, "x" | "y" | "size">): { cx2: number; cy2: number } {
  return { cx2: b.x * 2 + b.size - 1, cy2: b.y * 2 + b.size - 1 };
}
