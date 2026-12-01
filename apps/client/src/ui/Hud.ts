/** Barre du haut : indicateurs de la cité et commandes générales. */

import { dateFromTick, getTaxSetting } from "@odin/core";
import type { GameState, Rules } from "@odin/core";
import { AVAILABLE_LOCALES, LOCALES } from "@odin/i18n";
import type { Locale, Translator } from "@odin/i18n";
import { el } from "./dom";

export interface HudActions {
  onTax(setting: number): void;
  onSpeed(speed: number): void;
  onSave(): void;
  onLoad(): void;
  onNewGame(): void;
  onLocale(locale: Locale): void;
}

const SPEEDS = [0, 1, 2, 4] as const;

interface StatCell {
  root: HTMLElement;
  value: HTMLElement;
}

export class Hud {
  private stats = new Map<string, StatCell>();
  private taxSelect: HTMLSelectElement | null = null;
  private speedButtons: HTMLButtonElement[] = [];

  constructor(
    private readonly host: HTMLElement,
    private readonly actions: HudActions,
  ) {}

  /** (Re)construit la barre, notamment après un changement de langue. */
  build(i18n: Translator, rules: Rules, speed: number): void {
    this.host.replaceChildren();
    this.stats.clear();
    const stat = (key: string, label: string): HTMLElement => {
      const value = el("b", {}, "–");
      const root = el("span", { class: "stat" }, `${label} `, value);
      this.stats.set(key, { root, value });
      return root;
    };

    this.taxSelect = el("select", { "aria-label": i18n.t("hud.tax") });
    rules.economy.taxSettings.forEach((setting, index) => {
      this.taxSelect?.append(
        el("option", { value: index }, `${i18n.t(`tax.${setting.id}`)} (${setting.percent} %)`),
      );
    });
    this.taxSelect.addEventListener("change", () =>
      this.actions.onTax(Number(this.taxSelect?.value)),
    );

    this.speedButtons = SPEEDS.map((s) => {
      const button = el("button", { title: i18n.t("hud.speed") }, s === 0 ? "⏸" : `×${s}`);
      button.addEventListener("click", () => this.actions.onSpeed(s));
      return button;
    });
    this.setSpeed(speed);

    const locale = el("select", { "aria-label": i18n.t("hud.language") });
    for (const code of AVAILABLE_LOCALES) {
      locale.append(
        el("option", { value: code, selected: code === i18n.locale }, LOCALES[code].label),
      );
    }
    locale.addEventListener("change", () => this.actions.onLocale(locale.value as Locale));

    const button = (label: string, action: () => void): HTMLButtonElement => {
      const b = el("button", {}, label);
      b.addEventListener("click", action);
      return b;
    };

    this.host.append(
      el("span", { class: "title" }, i18n.t("app.title")),
      stat("date", ""),
      stat("treasury", i18n.t("hud.treasury")),
      stat("population", i18n.t("hud.population")),
      stat("mood", i18n.t("hud.mood")),
      stat("food", i18n.t("hud.food")),
      stat("workers", i18n.t("hud.workers")),
      stat("unemployed", i18n.t("hud.unemployed")),
      stat("vacant", i18n.t("hud.jobsVacant")),
      stat("sick", i18n.t("hud.sick")),
      stat("strikes", i18n.t("hud.strikes")),
      el("span", { class: "spacer" }),
      el(
        "span",
        { class: "controls" },
        `${i18n.t("hud.tax")} `,
        this.taxSelect,
        ...this.speedButtons,
        button(i18n.t("hud.save"), () => this.actions.onSave()),
        button(i18n.t("hud.load"), () => this.actions.onLoad()),
        button(i18n.t("hud.newGame"), () => this.actions.onNewGame()),
        locale,
      ),
    );
  }

  setSpeed(speed: number): void {
    this.speedButtons.forEach((b, i) => b.classList.toggle("active", SPEEDS[i] === speed));
  }

  update(state: GameState, rules: Rules, i18n: Translator): void {
    const c = state.city;
    const date = dateFromTick(state.tick, rules);
    this.set(
      "date",
      i18n.t("hud.date", {
        day: date.day + 1,
        month: i18n.t(`month.${date.month}`),
        year: date.year,
      }),
    );
    this.set("treasury", String(c.treasury), c.treasury < 0 ? "warn" : undefined);
    this.set("population", String(c.population));
    const trend = c.moodTarget > c.mood ? "↗" : c.moodTarget < c.mood ? "↘" : "→";
    this.set(
      "mood",
      `${c.mood} ${trend}`,
      c.mood < rules.unrest.strikeBelowMood ? "warn" : c.mood >= 60 ? "good" : undefined,
    );
    this.stats
      .get("mood")
      ?.root.setAttribute("title", i18n.t("hud.moodTrend", { target: c.moodTarget }));
    this.set("food", String(c.foodStock), c.famine ? "warn" : undefined);
    this.set("workers", `${c.employed}/${c.jobs}`);
    this.set(
      "unemployed",
      String(c.unemployed),
      c.workforce > 0 && c.unemployed * 5 > c.workforce ? "warn" : undefined,
    );
    this.set(
      "vacant",
      String(Math.max(0, c.jobs - c.employed)),
      c.jobs - c.employed > 0 ? "warn" : undefined,
    );
    this.set("sick", String(c.sick), c.sick > 0 ? "warn" : undefined);
    this.set("strikes", String(c.strikingBuildings), c.strikingBuildings > 0 ? "warn" : undefined);
    this.stats
      .get("treasury")
      ?.root.setAttribute(
        "title",
        i18n.t("hud.lastMonth", { taxes: c.lastMonth.taxes, wages: c.lastMonth.wages }),
      );
    if (this.taxSelect && document.activeElement !== this.taxSelect) {
      this.taxSelect.value = String(c.taxSetting);
      this.taxSelect.title = `${getTaxSetting(rules, c.taxSetting).mood} ${i18n.t("hud.mood")}`;
    }
  }

  private set(key: string, text: string, tone?: "warn" | "good"): void {
    const cell = this.stats.get(key);
    if (!cell) return;
    if (cell.value.textContent !== text) cell.value.textContent = text;
    cell.root.classList.toggle("warn", tone === "warn");
    cell.root.classList.toggle("good", tone === "good");
  }
}
