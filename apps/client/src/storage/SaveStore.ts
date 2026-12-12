/**
 * Persistance locale (navigateur / appli mobile). Une future version pourra
 * ajouter une sauvegarde dans le cloud derrière la même interface.
 *
 * Trois emplacements manuels et la sauvegarde automatique (chaque mois de
 * jeu). « Continuer » reprend la plus avancée.
 */

import { deserializeState, serializeState } from "@odin/core";
import type { GameState } from "@odin/core";
import { isLocale } from "@odin/i18n";
import type { Locale } from "@odin/i18n";

/** Nombre d'emplacements de sauvegarde manuelle. */
export const SAVE_SLOTS = 3;
const slotKey = (slot: number): string => `odin.save.slot${slot}`;
const AUTO_KEY = "odin.save.auto";
const LOCALE_KEY = "odin.locale";
const TUTORIAL_KEY = "odin.tutorial";
const DIFFICULTY_KEY = "odin.difficulty";
const CAMPAIGN_KEY = "odin.campaign";

function read(key: string): GameState | null {
  const raw = localStorage.getItem(key);
  if (!raw) return null;
  try {
    return deserializeState(raw);
  } catch (error) {
    console.warn("Sauvegarde ignorée :", error);
    return null;
  }
}

function write(key: string, state: GameState): void {
  try {
    localStorage.setItem(key, serializeState(state));
  } catch (error) {
    console.warn("Sauvegarde impossible :", error);
  }
}

export const SaveStore = {
  save(state: GameState, slot = 1): void {
    write(slotKey(slot), state);
  },

  load(slot = 1): GameState | null {
    return read(slotKey(slot));
  },

  /** Contenu de chaque emplacement (null s'il est vide), pour le menu. */
  slots(): (GameState | null)[] {
    return Array.from({ length: SAVE_SLOTS }, (_, i) => read(slotKey(i + 1)));
  },

  autosave(state: GameState): void {
    write(AUTO_KEY, state);
  },

  /** La sauvegarde automatique, sinon le premier emplacement manuel rempli. */
  latest(): GameState | null {
    const auto = read(AUTO_KEY);
    const manual = read(slotKey(1));
    if (!manual) return auto ?? SaveStore.slots().find((s) => s !== null) ?? null;
    if (!auto) return manual;
    return auto.seed === manual.seed && auto.tick < manual.tick ? manual : auto;
  },

  clearAutosave(): void {
    localStorage.removeItem(AUTO_KEY);
  },

  loadLocale(): Locale | null {
    const value = localStorage.getItem(LOCALE_KEY);
    return value && isLocale(value) ? value : null;
  },

  saveLocale(locale: Locale): void {
    localStorage.setItem(LOCALE_KEY, locale);
  },

  tutorialEnabled(): boolean {
    return localStorage.getItem(TUTORIAL_KEY) !== "off";
  },

  setTutorial(enabled: boolean): void {
    localStorage.setItem(TUTORIAL_KEY, enabled ? "on" : "off");
  },

  /** Dernière difficulté choisie (null : celle des règles). */
  difficulty(): string | null {
    return localStorage.getItem(DIFFICULTY_KEY);
  },

  setDifficulty(id: string): void {
    localStorage.setItem(DIFFICULTY_KEY, id);
  },

  /** Épisodes de campagne déjà gagnés. */
  episodesDone(): string[] {
    try {
      const raw = JSON.parse(localStorage.getItem(CAMPAIGN_KEY) ?? "[]") as unknown;
      return Array.isArray(raw) ? raw.filter((x): x is string => typeof x === "string") : [];
    } catch {
      return [];
    }
  },

  markEpisodeDone(id: string): void {
    const done = new Set(SaveStore.episodesDone());
    done.add(id);
    localStorage.setItem(CAMPAIGN_KEY, JSON.stringify([...done]));
  },
};
