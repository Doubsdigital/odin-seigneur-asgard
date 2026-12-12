/**
 * Persistance locale (navigateur / appli mobile). Une future version pourra
 * ajouter une sauvegarde dans le cloud derrière la même interface.
 *
 * Deux emplacements : la sauvegarde manuelle et la sauvegarde automatique
 * (chaque mois de jeu). « Continuer » reprend la plus récente des deux.
 */

import { deserializeState, serializeState } from "@odin/core";
import type { GameState } from "@odin/core";
import { isLocale } from "@odin/i18n";
import type { Locale } from "@odin/i18n";

const SAVE_KEY = "odin.save.slot1";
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
  save(state: GameState): void {
    write(SAVE_KEY, state);
  },

  load(): GameState | null {
    return read(SAVE_KEY);
  },

  autosave(state: GameState): void {
    write(AUTO_KEY, state);
  },

  /** La partie la plus avancée entre la sauvegarde manuelle et l'automatique. */
  latest(): GameState | null {
    const manual = read(SAVE_KEY);
    const auto = read(AUTO_KEY);
    if (!manual) return auto;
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
