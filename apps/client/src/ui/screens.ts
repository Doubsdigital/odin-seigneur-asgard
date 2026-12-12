/**
 * Contenu des fenêtres : menu principal, menu de jeu, dieux, objectifs, fin de
 * partie. Fonctions pures de construction DOM : les actions sont injectées.
 */

import { dateFromTick, hasSanctuary, objectiveProgress } from "@odin/core";
import type { GameState, MapKind, Objective, Rules, EpisodeRule } from "@odin/core";
import { AVAILABLE_LOCALES, LOCALES } from "@odin/i18n";
import type { Locale, Translator } from "@odin/i18n";
import { el } from "./dom";
import { GOD_ICONS, GOLD, HERO_ICONS } from "./icons";

function button(label: string, action: () => void, cls = ""): HTMLButtonElement {
  const b = el("button", { class: cls }, label);
  b.addEventListener("click", action);
  return b;
}

function localeSelect(i18n: Translator, onLocale: (l: Locale) => void): HTMLLabelElement {
  const select = el("select", { "aria-label": i18n.t("menu.language") });
  for (const code of AVAILABLE_LOCALES) {
    select.append(
      el("option", { value: code, selected: code === i18n.locale }, LOCALES[code].label),
    );
  }
  select.addEventListener("change", () => onLocale(select.value as Locale));
  return el("label", { class: "row" }, `🌐 ${i18n.t("menu.language")} `, select);
}

export interface MainMenuActions {
  hasSave: boolean;
  onCampaign(): void;
  tutorial: boolean;
  onContinue(): void;
  /** Ids des niveaux de difficulté, du plus facile au plus dur. */
  difficulties: string[];
  difficulty: string;
  /** Types de carte proposés en partie libre. */
  maps: string[];
  onNewGame(tutorial: boolean, difficulty: string, map: MapKind): void;
  onLocale(locale: Locale): void;
}

export function mainMenu(i18n: Translator, a: MainMenuActions): Node[] {
  const tutorial = el("input", { type: "checkbox", checked: a.tutorial });
  const difficulty = el("select", { "aria-label": i18n.t("menu.difficulty") });
  for (const id of a.difficulties) {
    difficulty.append(
      el("option", { value: id, selected: id === a.difficulty }, i18n.t(`difficulty.${id}.name`)),
    );
  }
  const difficultyDesc = el("p", { class: "hint" }, i18n.t(`difficulty.${a.difficulty}.desc`));
  const map = el("select", { "aria-label": i18n.t("menu.map") });
  for (const id of a.maps) map.append(el("option", { value: id }, i18n.t(`map.${id}.name`)));
  const mapDesc = el("p", { class: "hint" }, i18n.t(`map.${a.maps[0] ?? "fjord"}.desc`));
  map.addEventListener("change", () => {
    mapDesc.textContent = i18n.t(`map.${map.value}.desc`);
  });
  difficulty.addEventListener("change", () => {
    difficultyDesc.textContent = i18n.t(`difficulty.${difficulty.value}.desc`);
  });
  return [
    el("div", { class: "logo" }, "ᚩ"),
    el("h1", {}, i18n.t("app.title")),
    el("p", { class: "subtitle" }, i18n.t("app.subtitle")),
    el(
      "div",
      { class: "scenario" },
      el("h3", {}, i18n.t("menu.scenario")),
      el("p", {}, i18n.t("menu.scenarioDesc")),
    ),
    ...(a.hasSave ? [button(`▶ ${i18n.t("menu.continue")}`, a.onContinue, "primary big")] : []),
    button(
      `✦ ${i18n.t("menu.newGame")}`,
      () => a.onNewGame(tutorial.checked, difficulty.value, map.value as MapKind),
      a.hasSave ? "big" : "primary big",
    ),
    button(`📖 ${i18n.t("menu.campaign")}`, a.onCampaign, "big"),
    el("label", { class: "row" }, `⚔ ${i18n.t("menu.difficulty")} `, difficulty),
    difficultyDesc,
    el("label", { class: "row" }, `🗺️ ${i18n.t("menu.map")} `, map),
    mapDesc,
    el("label", { class: "row" }, tutorial, ` ${i18n.t("menu.tutorial")}`),
    localeSelect(i18n, a.onLocale),
    el("p", { class: "credits" }, i18n.t("menu.credits")),
  ];
}

export interface GameMenuActions {
  onResume(): void;
  onSave(slot: number): void;
  onLoad(slot: number): void;
  onNewGame(): void;
  onMainMenu(): void;
  onLocale(locale: Locale): void;
}

export function gameMenu(
  i18n: Translator,
  rules: Rules,
  slots: readonly (GameState | null)[],
  a: GameMenuActions,
): Node[] {
  // Un emplacement par ligne : ce qu'il contient, Sauver, Charger.
  const rows = slots.map((s, i) => {
    const slot = i + 1;
    let label = i18n.t("menu.slotEmpty");
    if (s) {
      const date = dateFromTick(s.tick, rules);
      label = i18n.t("menu.slotInfo", {
        year: date.year,
        month: i18n.t(`month.${date.month}`),
        population: s.city.population,
      });
    }
    const load = button(`📂 ${i18n.t("hud.load")}`, () => a.onLoad(slot));
    if (!s) load.setAttribute("disabled", "");
    return el(
      "div",
      { class: "save-slot" },
      el(
        "div",
        {},
        el("strong", {}, i18n.t("menu.slot", { n: slot })),
        el("div", { class: "muted" }, label),
      ),
      button(`💾 ${i18n.t("hud.save")}`, () => {
        if (!s || window.confirm(i18n.t("menu.confirmOverwrite"))) a.onSave(slot);
      }),
      load,
    );
  });
  return [
    el("h2", {}, i18n.t("menu.menu")),
    button(`▶ ${i18n.t("menu.resume")}`, a.onResume, "primary big"),
    ...rows,
    button(`✦ ${i18n.t("hud.newGame")}`, a.onNewGame, "big"),
    button(`🏠 ${i18n.t("menu.quitToMenu")}`, a.onMainMenu, "big"),
    localeSelect(i18n, a.onLocale),
  ];
}

export function godsPanel(
  state: GameState,
  rules: Rules,
  i18n: Translator,
  onFestival: (god: string) => void,
  onHelp: (god: string) => void,
  onQuest: () => void,
): Node[] {
  const max = rules.religion.maxFavor;
  const cards = rules.gods.map((god) => {
    const favor = state.gods[god.id] ?? 0;
    const percent = Math.round((favor * 100) / max);
    const tone = favor >= god.blessingAbove ? "good" : favor <= god.wrathBelow ? "warn" : "";
    const festival = button(
      `🎉 ${i18n.t("panel.festival", { cost: rules.religion.festivalCost })}`,
      () => onFestival(god.id),
    );
    festival.disabled = state.city.treasury < rules.religion.festivalCost;
    // Sanctuaire (Zeus) : le dieu vit dans la cité et répond aux appels.
    const extra: Node[] = [];
    if (god.help) {
      const effect = i18n.t(`god.${god.id}.help`);
      if (!hasSanctuary(state, rules, god.id)) {
        extra.push(el("p", { class: "muted" }, `🏛️ ${i18n.t("panel.helpNeedsSanctuary")}`));
      } else {
        extra.push(
          el("p", {}, `👣 ${i18n.t("panel.walks", { effect: i18n.t(`god.${god.id}.walk`) })}`),
        );
        const ready = state.helpReady[god.id] ?? 0;
        if (state.tick >= ready) {
          extra.push(
            button(`🙏 ${i18n.t("panel.help", { effect })}`, () => onHelp(god.id), "primary"),
          );
        } else {
          const days = Math.ceil((ready - state.tick) / rules.time.ticksPerDay);
          extra.push(el("p", { class: "muted" }, `⏳ ${i18n.t("panel.helpWait", { days })}`));
        }
      }
    }
    return el(
      "div",
      { class: "god" },
      el("div", { class: "god-icon" }, GOD_ICONS[god.id] ?? "ᛟ"),
      el(
        "div",
        { class: "god-body" },
        el(
          "h3",
          {},
          `${i18n.t(`god.${god.id}.name`)} `,
          el("small", {}, i18n.t(`god.${god.id}.title`)),
        ),
        el("div", { class: `bar ${tone}` }, el("span", { style: `width:${percent}%` })),
        el("p", {}, i18n.t("panel.favor", { favor, max })),
        el(
          "p",
          { class: "muted" },
          `✨ ${i18n.t(`god.${god.id}.blessing`)} · ⚠️ ${i18n.t(`god.${god.id}.wrath`)}`,
        ),
        festival,
        ...extra,
      ),
    );
  });
  const first = rules.gods[0];
  return [
    el("h2", {}, `ᛟ ${i18n.t("panel.godsTitle")}`),
    el("p", { class: "muted" }, i18n.t("panel.templesHint")),
    ...(first
      ? [
          el(
            "p",
            { class: "muted" },
            i18n.t("panel.blessingHint", { above: first.blessingAbove, below: first.wrathBelow }),
          ),
        ]
      : []),
    ...cards,
    ...heroesSection(state, rules, i18n, onQuest),
  ];
}

/** Héros (présents, en quête, attendus) et quête demandée par un dieu. */
function heroesSection(
  state: GameState,
  rules: Rules,
  i18n: Translator,
  onQuest: () => void,
): Node[] {
  const heroes = rules.heroes ?? [];
  if (heroes.length === 0) return [];
  const days = (tick: number): number =>
    Math.max(0, Math.ceil((tick - state.tick) / rules.time.ticksPerDay));
  const rows = heroes.map((hero) => {
    const here = state.heroes.find((h) => h.id === hero.id);
    const status = !here
      ? i18n.t("panel.heroMissing")
      : here.awayUntil > 0
        ? i18n.t("panel.heroAway", { days: days(here.awayUntil) })
        : i18n.t("panel.heroHere", { slain: here.slain });
    return el(
      "p",
      { class: here ? "" : "muted" },
      `${HERO_ICONS[hero.id] ?? "🛡️"} `,
      el("b", {}, i18n.t(`hero.${hero.id}.name`)),
      ` (${i18n.t(`hero.${hero.id}.title`)}) — ${status}`,
    );
  });
  const quest = state.quest;
  let questNodes: Node[];
  if (!quest) {
    questNodes = [el("p", { class: "muted" }, i18n.t("panel.questNone"))];
  } else {
    const names = {
      godName: i18n.t(`god.${quest.god}.name`),
      heroName: i18n.t(`hero.${quest.hero}.name`),
    };
    if (quest.returns > 0) {
      questNodes = [
        el("p", {}, `🧭 ${i18n.t("panel.questAway", { ...names, days: days(quest.returns) })}`),
      ];
    } else {
      const go = button(`🧭 ${i18n.t("panel.questGo", names)}`, onQuest, "primary");
      const hero = state.heroes.find((h) => h.id === quest.hero);
      go.disabled = !hero || hero.awayUntil > 0;
      questNodes = [
        el(
          "p",
          { class: "warn" },
          `📜 ${i18n.t("panel.questLine", { ...names, days: days(quest.deadline) })}`,
        ),
        go,
      ];
    }
  }
  return [el("h2", {}, `🛡️ ${i18n.t("panel.heroesTitle")}`), ...questNodes, ...rows];
}

export function objectiveLabel(o: Objective, rules: Rules, i18n: Translator): string {
  const target = o.kind === "housingLevel" || o.kind === "building" ? o.count : o.target;
  return i18n.t(`objective.${o.id}`, { target });
}

export function objectivesPanel(state: GameState, rules: Rules, i18n: Translator): Node[] {
  const rows = state.scenario.objectives.map((o) => {
    const done = state.objectivesDone.includes(o.id);
    const { value, target } = objectiveProgress(state, rules, o);
    const percent = done
      ? 100
      : Math.max(0, Math.min(100, Math.round((value * 100) / Math.max(1, target))));
    return el(
      "div",
      { class: done ? "objective done" : "objective" },
      el("p", {}, `${done ? "✅" : "⬜"} ${objectiveLabel(o, rules, i18n)}`),
      el("div", { class: "bar good" }, el("span", { style: `width:${percent}%` })),
      el(
        "p",
        { class: "muted" },
        done ? i18n.t("panel.objectiveDone") : `${Math.min(value, target)} / ${target}`,
      ),
    );
  });
  const episode = state.scenario.episode;
  return [
    el("h2", {}, `🎯 ${i18n.t("panel.objectivesTitle")}`),
    ...(episode ? [el("p", { class: "muted" }, `📖 ${i18n.t(`episode.${episode}.name`)}`)] : []),
    ...rows,
  ];
}

export function endScreen(
  won: boolean,
  i18n: Translator,
  onKeepPlaying: () => void,
  onRestart: () => void,
  onNextEpisode?: () => void,
): Node[] {
  return [
    ...(won && onNextEpisode
      ? [button(`📖 ${i18n.t("campaign.next")}`, onNextEpisode, "primary big")]
      : []),
    el("div", { class: "logo" }, won ? "🏆" : "🐦‍⬛"),
    el("h1", {}, i18n.t(won ? "panel.victoryTitle" : "panel.defeatTitle")),
    el("p", {}, i18n.t(won ? "panel.victoryText" : "panel.defeatText")),
    ...(won ? [button(`▶ ${i18n.t("panel.keepPlaying")}`, onKeepPlaying, "primary big")] : []),
    button(`✦ ${i18n.t("panel.restart")}`, onRestart, won ? "big" : "primary big"),
  ];
}

export interface CampaignActions {
  episodes: EpisodeRule[];
  done: string[];
  onPlay(episode: string): void;
  onBack(): void;
}

/** Écran de la campagne : épisodes dans l'ordre, chacun débloqué par le précédent. */
export function campaignScreen(rules: Rules, i18n: Translator, a: CampaignActions): Node[] {
  const cards = a.episodes.map((e, index) => {
    const done = a.done.includes(e.id);
    const previous = a.episodes[index - 1];
    const open = index === 0 || done || (previous !== undefined && a.done.includes(previous.id));
    const goals = e.objectives.map((o) => `• ${objectiveLabel(o, rules, i18n)}`);
    const card = el(
      "div",
      { class: open ? "episode" : "episode locked" },
      el(
        "h3",
        {},
        `${done ? "✅" : open ? "▶" : "🔒"} ${index + 1}. ${i18n.t(`episode.${e.id}.name`)}`,
      ),
      el("p", {}, i18n.t(`episode.${e.id}.desc`)),
      el("p", { class: "muted" }, goals.join("  ")),
    );
    if (open) {
      card.append(
        button(
          done ? i18n.t("campaign.replay") : i18n.t("campaign.play"),
          () => a.onPlay(e.id),
          done ? "" : "primary",
        ),
      );
    } else {
      card.append(el("p", { class: "muted" }, i18n.t("campaign.locked")));
    }
    return card;
  });
  return [
    el("h1", {}, `📖 ${i18n.t("campaign.title")}`),
    el("p", { class: "subtitle" }, i18n.t("campaign.intro")),
    ...cards,
    button(`← ${i18n.t("campaign.back")}`, a.onBack),
  ];
}

export { GOLD };
