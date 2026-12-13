/**
 * @odin/core — moteur de simulation pur et déterministe.
 *
 * Aucune dépendance au navigateur, au rendu, au réseau ni à l'horloge.
 * Tourne à l'identique dans le client, sur un serveur ou dans les tests.
 */

export * from "./rng";
export * from "./rules";
export * from "./state";
export * from "./events";
export * from "./commands";
export * from "./time";
export * from "./game";
export * from "./simulation";
export * from "./persistence";
export { efficiencyPercent } from "./systems/labour";
export { computeMoodTarget } from "./systems/mood";
export { hasLabourAccess } from "./systems/labour";
export { accessTiles, findRoadPath } from "./world/roads";
export { goodsTotal, storageSpace, syncStock } from "./systems/stock";
export { appealAt, footprintDistance } from "./systems/appeal";
export { avenuesToPave } from "./systems/paving";
export { FIRE_LIMIT, FIRE_WARNING } from "./systems/fire";
export { storedCap } from "./systems/walkers";
export { averageFavor } from "./systems/religion";
export { objectiveProgress } from "./systems/objectives";
export { sanctuaryPercent } from "./systems/divine";
export { requirementMet } from "./systems/heroes";
export { alliedDefense, cityDefense, landingSite } from "./systems/army";
export { cityGarrison, expeditionDays } from "./systems/expedition";
export { squadHome } from "./systems/squad";
export { tradePrice } from "./systems/economy";
export { entryNetwork, layRoad, linkedToEntry } from "./world/entry";
export type { ObjectiveProgress } from "./systems/objectives";
export { MAP_KINDS } from "./world/mapgen";
export type { MapKind } from "./world/mapgen";
