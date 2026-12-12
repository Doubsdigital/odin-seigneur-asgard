/** Traduit un événement de simulation en message pour le joueur. */

import type { GameEvent, Rules, Objective } from "@odin/core";
import type { Translator } from "@odin/i18n";
import { objectiveLabel } from "./screens";

export type Tone = "info" | "good" | "bad";

export interface Message {
  text: string;
  tone: Tone;
}

const TONES: Record<GameEvent["type"], Tone> = {
  newMonth: "info",
  houseEvolved: "good",
  houseDevolved: "bad",
  epidemic: "bad",
  deaths: "bad",
  famine: "bad",
  famineEnded: "good",
  strikeStarted: "bad",
  strikeEnded: "good",
  riot: "bad",
  riotQuelled: "good",
  emigration: "bad",
  labourShortage: "bad",
  highUnemployment: "bad",
  bankrupt: "bad",
  winterStarted: "info",
  winterEnded: "good",
  cold: "bad",
  trade: "good",
  blessing: "good",
  wrath: "bad",
  monsterAppeared: "bad",
  monsterSlain: "good",
  monsterDestroyed: "bad",
  monsterLeft: "info",
  objectiveCompleted: "good",
  fire: "bad",
  fireRisk: "bad",
  collapse: "bad",
  collapseRisk: "bad",
  sanctuaryCompleted: "good",
  godVisit: "info",
  godHelp: "good",
  lokiAppeared: "bad",
  lokiDestroyed: "bad",
  lokiLeft: "info",
  lokiBanished: "good",
  heroArrived: "good",
  heroLeft: "bad",
  questOffered: "info",
  questStarted: "info",
  questCompleted: "good",
  questFailed: "bad",
  huscarlTrained: "info",
  drakkarBuilt: "good",
  invasionWarning: "bad",
  tributePaid: "info",
  invasionRepelled: "good",
  invasionLost: "bad",
  cityRequest: "info",
  requestFulfilled: "good",
  requestFailed: "bad",
  expeditionWon: "good",
  expeditionLost: "bad",
  expeditionReturned: "info",
  vassalTribute: "good",
  squadJoined: "good",
  godAttacks: "bad",
  callForHelp: "bad",
  helpGiven: "good",
  helpRefused: "bad",
  godDuel: "info",
  becameAlly: "good",
  victory: "good",
  defeat: "bad",
};

/** Événements trop fréquents pour être affichés un par un. */
const QUIET: ReadonlySet<GameEvent["type"]> = new Set([
  "houseEvolved",
  "emigration",
  "godVisit",
  "huscarlTrained",
]);

export function describeEvent(
  event: GameEvent,
  rules: Rules,
  i18n: Translator,
  objectives: readonly Objective[] = rules.objectives,
): Message | null {
  if (QUIET.has(event.type)) return null;
  const params: Record<string, string | number> = {};
  for (const [key, value] of Object.entries(event)) {
    if (typeof value === "number" || typeof value === "string") params[key] = value;
  }
  let key = `event.${event.type}`;
  switch (event.type) {
    case "houseDevolved": {
      const level = rules.housingLevels[event.level];
      params.levelName = level ? i18n.t(`housing.${level.id}`) : "";
      break;
    }
    case "riot":
      params.buildingName = i18n.t(`building.${event.buildingType}.name`);
      break;
    case "newMonth":
      params.month = i18n.t(`month.${event.month}`);
      break;
    case "blessing":
    case "wrath":
      params.godName = i18n.t(`god.${event.god}.name`);
      params.effectName = i18n.t(`god.${event.god}.${event.type}`);
      if (event.type === "wrath" && event.caprice) key = "event.wrathCaprice";
      break;
    case "monsterAppeared":
      params.monsterName = i18n.t(`monster.${event.monster}`);
      if (event.god) {
        key = event.city ? "event.monsterSentByCity" : "event.monsterSentBy";
        params.godName = i18n.t(`god.${event.god}.name`);
        if (event.city) params.cityName = i18n.t(`city.${event.city}.name`);
      }
      break;
    case "monsterLeft":
      params.monsterName = i18n.t(`monster.${event.monster}`);
      break;
    case "godAttacks":
      params.godName = i18n.t(`god.${event.god}.name`);
      if (event.city) {
        key = "event.godSentByCity";
        params.cityName = i18n.t(`city.${event.city}.name`);
      }
      break;
    case "godDuel":
      key = event.won ? "event.godDuelWon" : "event.godDuelLost";
      params.godName = i18n.t(`god.${event.god}.name`);
      params.foeName = i18n.t(`god.${event.foe}.name`);
      break;
    case "monsterSlain":
      params.monsterName = i18n.t(`monster.${event.monster}`);
      if (event.god) {
        key = "event.monsterSlainByGod";
        params.godName = i18n.t(`god.${event.god}.name`);
      }
      if (event.hero) {
        key = "event.monsterSlainByHero";
        params.heroName = i18n.t(`hero.${event.hero}.name`);
      }
      break;
    case "sanctuaryCompleted":
    case "godVisit":
      params.godName = i18n.t(`god.${event.god}.name`);
      break;
    case "godHelp":
      params.godName = i18n.t(`god.${event.god}.name`);
      params.effectName = i18n.t(`god.${event.god}.help`);
      break;
    case "lokiBanished":
      if (event.hero) {
        key = "event.lokiBanishedByHero";
        params.heroName = i18n.t(`hero.${event.hero}.name`);
      }
      break;
    case "heroArrived":
    case "heroLeft":
      params.heroName = i18n.t(`hero.${event.hero}.name`);
      break;
    case "questOffered":
    case "questStarted":
    case "questCompleted":
    case "questFailed":
      params.heroName = i18n.t(`hero.${event.hero}.name`);
      params.godName = i18n.t(`god.${event.god}.name`);
      break;
    case "cityRequest":
      params.cityName = i18n.t(`city.${event.city}.name`);
      params.resourceName = i18n.t(`resource.${event.resource}`);
      break;
    case "requestFulfilled":
    case "requestFailed":
    case "becameAlly":
    case "callForHelp":
    case "helpGiven":
    case "helpRefused":
    case "expeditionWon":
    case "expeditionLost":
    case "expeditionReturned":
      params.cityName = i18n.t(`city.${event.city}.name`);
      break;
    case "invasionWarning":
      if (event.city) {
        key = "event.invasionWarningFrom";
        params.cityName = i18n.t(`city.${event.city}.name`);
      }
      break;
    case "invasionRepelled":
      if (event.allies > 0) key = "event.invasionRepelledAllies";
      break;
    case "lokiDestroyed":
      params.buildingName = i18n.t(`building.${event.buildingType}.name`);
      break;
    case "fire":
    case "collapse":
      params.buildingName = i18n.t(`building.${event.buildingType}.name`);
      break;
    case "monsterDestroyed":
      params.monsterName = i18n.t(`monster.${event.monster}`);
      params.buildingName = i18n.t(`building.${event.buildingType}.name`);
      break;
    case "objectiveCompleted": {
      const objective = objectives.find((o) => o.id === event.objective);
      params.objectiveName = objective ? objectiveLabel(objective, rules, i18n) : event.objective;
      break;
    }
    default:
      break;
  }
  return { text: i18n.t(key, params), tone: TONES[event.type] };
}
