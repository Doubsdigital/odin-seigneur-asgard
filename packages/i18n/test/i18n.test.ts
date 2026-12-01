import { describe, expect, it } from "vitest";
import { defaultRules } from "@odin/data";
import { AVAILABLE_LOCALES, LOCALES, createTranslator, detectLocale, flatten } from "../src";

const EVENT_TYPES = [
  "newMonth",
  "houseEvolved",
  "houseDevolved",
  "epidemic",
  "deaths",
  "famine",
  "famineEnded",
  "strikeStarted",
  "strikeEnded",
  "riot",
  "riotQuelled",
  "emigration",
  "labourShortage",
  "highUnemployment",
  "bankrupt",
  "winterStarted",
  "winterEnded",
  "cold",
  "trade",
  "blessing",
  "wrath",
  "monsterAppeared",
  "monsterSlain",
  "monsterSlainByGod",
  "monsterDestroyed",
  "monsterLeft",
  "objectiveCompleted",
  "victory",
  "defeat",
];

describe("i18n", () => {
  const reference = Object.keys(flatten(LOCALES.fr.messages)).sort();

  it.each(AVAILABLE_LOCALES)(
    "la langue %s a exactement les mêmes clés que le français",
    (locale) => {
      expect(Object.keys(flatten(LOCALES[locale].messages)).sort()).toEqual(reference);
    },
  );

  it("traduit chaque bâtiment, niveau, taux, dieu, monstre, objectif et événement du jeu", () => {
    const { has } = createTranslator("fr");
    const keys = [
      ...defaultRules.buildings.flatMap((b) => [`building.${b.id}.name`, `building.${b.id}.desc`]),
      ...defaultRules.housingLevels.map((h) => `housing.${h.id}`),
      ...defaultRules.economy.taxSettings.map((t) => `tax.${t.id}`),
      ...EVENT_TYPES.map((e) => `event.${e}`),
      ...defaultRules.buildings.map((b) => `category.${b.category}`),
      ...defaultRules.gods.flatMap((g) => [
        `god.${g.id}.name`,
        `god.${g.id}.title`,
        `god.${g.id}.blessing`,
        `god.${g.id}.wrath`,
      ]),
      ...defaultRules.monsters.map((m) => `monster.${m.id}`),
      ...defaultRules.objectives.map((o) => `objective.${o.id}`),
      ...Array.from({ length: defaultRules.time.monthsPerYear }, (_, i) => `month.${i}`),
    ];
    expect(keys.filter((k) => !has(k))).toEqual([]);
  });

  it("remplace les paramètres et revient au français si une clé manque", () => {
    const en = createTranslator("en");
    expect(en.t("event.deaths", { count: 3 })).toBe("3 residents died of disease.");
    expect(en.t("clé.inconnue")).toBe("clé.inconnue");
  });

  it("détecte la langue du navigateur", () => {
    expect(detectLocale(["en-US", "fr"])).toBe("en");
    expect(detectLocale(["de-DE"])).toBe("fr");
  });
});
