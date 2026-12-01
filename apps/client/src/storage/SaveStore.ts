/**
 * Persistance locale (navigateur / appli mobile). Une future version pourra
 * ajouter une sauvegarde dans le cloud derrière la même interface.
 */

import { deserializeState, serializeState } from "@odin/core";
import type { GameState } from "@odin/core";
import { isLocale } from "@odin/i18n";
import type { Locale } from "@odin/i18n";

const SAVE_KEY = "odin.save.slot1";
const LOCALE_KEY = "odin.locale";

export const SaveStore = {
  save(state: GameState): void {
    localStorage.setItem(SAVE_KEY, serializeState(state));
  },

  load(): GameState | null {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    try {
      return deserializeState(raw);
    } catch (error) {
      console.warn("Sauvegarde ignorée :", error);
      return null;
    }
  },

  loadLocale(): Locale | null {
    const value = localStorage.getItem(LOCALE_KEY);
    return value && isLocale(value) ? value : null;
  },

  saveLocale(locale: Locale): void {
    localStorage.setItem(LOCALE_KEY, locale);
  },
};
