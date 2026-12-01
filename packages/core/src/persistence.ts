/**
 * Sauvegarde, chargement et empreinte de l'état.
 *
 * L'empreinte (hash) sert en multijoueur : les joueurs comparent régulièrement
 * leur empreinte pour détecter une désynchronisation.
 */

import { SCHEMA_VERSION } from "./state";
import type { GameState } from "./state";

export function serializeState(state: GameState): string {
  return JSON.stringify(state);
}

export function deserializeState(json: string): GameState {
  const data = JSON.parse(json) as Partial<GameState>;
  if (data.schemaVersion !== SCHEMA_VERSION) {
    throw new Error(
      `Sauvegarde incompatible (version ${String(data.schemaVersion)}, attendue ${SCHEMA_VERSION}).`,
    );
  }
  return data as GameState;
}

export function cloneState(state: GameState): GameState {
  return JSON.parse(serializeState(state)) as GameState;
}

/** Empreinte FNV-1a 32 bits de l'état, en hexadécimal. */
export function hashState(state: GameState): string {
  const text = serializeState(state);
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}
