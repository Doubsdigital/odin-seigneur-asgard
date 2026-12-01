/**
 * @odin/i18n — traductions. Aucun texte affiché au joueur n'est écrit en dur
 * dans le code : tout passe par une clé (ex. `building.market.name`).
 *
 * Ajouter une langue = ajouter `locales/<code>.json` (mêmes clés que fr.json)
 * et l'enregistrer ci-dessous. Un test vérifie que toutes les langues ont
 * exactement les mêmes clés.
 */

import en from "../locales/en.json";
import fr from "../locales/fr.json";

type Tree = { [key: string]: string | Tree };

export const LOCALES = {
  fr: { label: "Français", messages: fr as Tree },
  en: { label: "English", messages: en as Tree },
} as const;

export type Locale = keyof typeof LOCALES;
export const DEFAULT_LOCALE: Locale = "fr";
export const AVAILABLE_LOCALES = Object.keys(LOCALES) as Locale[];

export type TranslationParams = Record<string, string | number>;

export interface Translator {
  readonly locale: Locale;
  t(key: string, params?: TranslationParams): string;
  has(key: string): boolean;
}

/** Aplatis un arbre de traductions en { "a.b.c": "texte" }. */
export function flatten(tree: Tree, prefix = ""): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(tree)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") out[path] = value;
    else Object.assign(out, flatten(value, path));
  }
  return out;
}

const flatCache = new Map<Locale, Record<string, string>>();
function messagesFor(locale: Locale): Record<string, string> {
  let flat = flatCache.get(locale);
  if (!flat) {
    flat = flatten(LOCALES[locale].messages);
    flatCache.set(locale, flat);
  }
  return flat;
}

export function isLocale(value: string): value is Locale {
  return value in LOCALES;
}

/** Choisit la meilleure langue parmi les préférences du navigateur. */
export function detectLocale(preferred: readonly string[]): Locale {
  for (const tag of preferred) {
    const base = tag.toLowerCase().split("-")[0] ?? "";
    if (isLocale(base)) return base;
  }
  return DEFAULT_LOCALE;
}

export function createTranslator(locale: Locale): Translator {
  const primary = messagesFor(locale);
  const fallback = messagesFor(DEFAULT_LOCALE);
  return {
    locale,
    has: (key) => key in primary || key in fallback,
    t(key, params) {
      const template = primary[key] ?? fallback[key] ?? key;
      if (!params) return template;
      return template.replace(/\{(\w+)\}/g, (match, name: string) =>
        name in params ? String(params[name]) : match,
      );
    },
  };
}
