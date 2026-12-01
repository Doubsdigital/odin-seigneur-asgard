/** Traduit un événement de simulation en message pour le joueur. */

import type { GameEvent, Rules } from "@odin/core";
import type { Translator } from "@odin/i18n";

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
};

/** Événements trop fréquents pour être affichés un par un. */
const QUIET: ReadonlySet<GameEvent["type"]> = new Set(["houseEvolved"]);

export function describeEvent(event: GameEvent, rules: Rules, i18n: Translator): Message | null {
  if (QUIET.has(event.type)) return null;
  const params: Record<string, string | number> = {};
  for (const [key, value] of Object.entries(event)) {
    if (typeof value === "number" || typeof value === "string") params[key] = value;
  }
  if (event.type === "houseDevolved") {
    const level = rules.housingLevels[event.level];
    params.levelName = level ? i18n.t(`housing.${level.id}`) : "";
  }
  if (event.type === "riot") params.buildingName = i18n.t(`building.${event.buildingType}.name`);
  if (event.type === "newMonth") params.month = i18n.t(`month.${event.month}`);
  return { text: i18n.t(`event.${event.type}`, params), tone: TONES[event.type] };
}
