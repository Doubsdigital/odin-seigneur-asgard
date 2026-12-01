/**
 * Barre du haut : indicateurs essentiels toujours visibles, détails repliables
 * (indispensable sur téléphone), accès aux dieux, objectifs, vitesse et menu.
 */

import { RESOURCES, dateFromTick, getTaxSetting, isWinterMonth } from "@odin/core";
import type { GameState, Rules } from "@odin/core";
import type { Translator } from "@odin/i18n";
import { el } from "./dom";
import { GOLD, RESOURCE_ICONS } from "./icons";

export interface HudActions {
  onTax(setting: number): void;
  onSpeed(speed: number): void;
  onMenu(): void;
  onGods(): void;
  onObjectives(): void;
}

/** Vitesses proposées : 10 % à 100 % par pas de 10, puis accéléré. */
export const SPEEDS = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.5, 2, 3] as const;

/** Vitesse suivante (+1) ou précédente (−1) ; depuis la pause, reprend à 10 %. */
export function stepSpeed(current: number, direction: 1 | -1): number {
  if (current === 0) return direction > 0 ? SPEEDS[0] : 0;
  const index = SPEEDS.findIndex((s) => Math.abs(s - current) < 1e-6);
  const next =
    SPEEDS[Math.max(0, Math.min(SPEEDS.length - 1, (index === -1 ? 9 : index) + direction))];
  return next ?? current;
}

export function speedLabel(speed: number): string {
  return speed === 0 ? "⏸" : `${Math.round(speed * 100)} %`;
}
type Tone = "warn" | "good" | undefined;

interface StatCell {
  root: HTMLElement;
  value: HTMLElement;
}

export class Hud {
  private stats = new Map<string, StatCell>();
  private taxSelect: HTMLSelectElement | null = null;
  private pauseButton: HTMLButtonElement | null = null;
  private speedValue: HTMLElement | null = null;
  private speed = 1;
  private details = false;
  private alert: HTMLElement | null = null;

  constructor(
    private readonly host: HTMLElement,
    private readonly actions: HudActions,
  ) {}

  /** (Re)construit la barre, notamment après un changement de langue. */
  build(i18n: Translator, rules: Rules, speed: number): void {
    this.host.replaceChildren();
    this.stats.clear();
    const stat = (key: string, icon: string, title: string, secondary = false): HTMLElement => {
      const value = el("b", {}, "–");
      const root = el(
        "span",
        { class: secondary ? "stat secondary" : "stat", title },
        `${icon} `,
        value,
      );
      this.stats.set(key, { root, value });
      return root;
    };
    const button = (
      label: string,
      title: string,
      action: () => void,
      cls = "",
    ): HTMLButtonElement => {
      const b = el("button", { title, "aria-label": title, class: cls }, label);
      b.addEventListener("click", action);
      return b;
    };

    /** Bouton icône + libellé (le libellé disparaît sur téléphone). */
    const labelled = (icon: string, label: string, action: () => void): HTMLButtonElement => {
      const b = el(
        "button",
        { title: label, "aria-label": label },
        `${icon} `,
        el("span", { class: "label" }, label),
      );
      b.addEventListener("click", action);
      return b;
    };

    this.taxSelect = el("select", { "aria-label": i18n.t("hud.tax"), title: i18n.t("hud.tax") });
    rules.economy.taxSettings.forEach((setting, index) => {
      this.taxSelect?.append(
        el(
          "option",
          { value: index },
          `${GOLD} ${i18n.t(`tax.${setting.id}`)} ${setting.percent} %`,
        ),
      );
    });
    this.taxSelect.addEventListener("change", () =>
      this.actions.onTax(Number(this.taxSelect?.value)),
    );

    this.pauseButton = button(
      "⏸",
      i18n.t("hud.pause"),
      () => this.actions.onSpeed(this.speed === 0 ? -1 : 0),
      "speed",
    );
    const slower = button(
      "−",
      i18n.t("hud.slower"),
      () => this.actions.onSpeed(stepSpeed(this.speed, -1)),
      "speed",
    );
    const faster = button(
      "+",
      i18n.t("hud.faster"),
      () => this.actions.onSpeed(stepSpeed(this.speed, 1)),
      "speed",
    );
    this.speedValue = el("span", { class: "speed-value", title: i18n.t("hud.speed") }, "");
    const speedGroup = el(
      "span",
      { class: "speed-group" },
      this.pauseButton,
      slower,
      this.speedValue,
      faster,
    );
    this.setSpeed(speed);

    const detailsButton = button(
      "⋯",
      i18n.t("hud.details"),
      () => {
        this.details = !this.details;
        this.host.classList.toggle("show-details", this.details);
      },
      "details-toggle",
    );
    this.alert = el("span", { class: "alert", hidden: true });

    this.host.append(
      button("☰", i18n.t("menu.menu"), () => this.actions.onMenu(), "menu"),
      stat("date", "📅", ""),
      stat("treasury", GOLD, i18n.t("hud.treasury")),
      stat("population", "👥", i18n.t("hud.population")),
      stat("mood", "🙂", i18n.t("hud.mood")),
      ...RESOURCES.map((r) => stat(r, RESOURCE_ICONS[r], i18n.t(`hud.${r}`), r === "iron")),
      stat("workers", "🛠️", i18n.t("hud.workers"), true),
      stat("unemployed", "🪑", i18n.t("hud.unemployed"), true),
      stat("vacant", "📭", i18n.t("hud.jobsVacant"), true),
      stat("sick", "🤒", i18n.t("hud.sick"), true),
      stat("strikes", "✊", i18n.t("hud.strikes"), true),
      this.alert,
      el("span", { class: "spacer" }),
      el(
        "span",
        { class: "controls" },
        detailsButton,
        labelled("ᛟ", i18n.t("hud.gods"), () => this.actions.onGods()),
        labelled("🎯", i18n.t("hud.objectives"), () => this.actions.onObjectives()),
        this.taxSelect,
        speedGroup,
      ),
    );
  }

  setSpeed(speed: number): void {
    this.speed = speed;
    this.pauseButton?.classList.toggle("active", speed === 0);
    if (this.pauseButton) this.pauseButton.textContent = speed === 0 ? "▶" : "⏸";
    if (this.speedValue) this.speedValue.textContent = speedLabel(speed);
  }

  update(state: GameState, rules: Rules, i18n: Translator): void {
    const c = state.city;
    const date = dateFromTick(state.tick, rules);
    const winter = isWinterMonth(rules, date.month);
    this.set(
      "date",
      `${winter ? "❄️" : "☀️"} ${i18n.t("hud.date", { day: date.day + 1, month: i18n.t(`month.${date.month}`), year: date.year })}`,
    );
    this.set("treasury", String(c.treasury), c.treasury < 0 ? "warn" : undefined);
    this.set("population", String(c.population));
    const trend = c.moodTarget > c.mood ? "↗" : c.moodTarget < c.mood ? "↘" : "→";
    const moodTone: Tone =
      c.mood < rules.unrest.strikeBelowMood ? "warn" : c.mood >= 60 ? "good" : undefined;
    this.set("mood", `${c.mood} ${trend}`, moodTone);
    this.title(
      "mood",
      `${i18n.t("hud.mood")} — ${i18n.t("hud.moodTrend", { target: c.moodTarget })}`,
    );
    this.set("food", String(c.stock.food), c.famine ? "warn" : undefined);
    this.set("wood", String(c.stock.wood), c.cold ? "warn" : undefined);
    this.set("stone", String(c.stock.stone));
    this.set("iron", String(c.stock.iron));
    this.set("workers", `${c.employed}/${c.jobs}`);
    this.set(
      "unemployed",
      String(c.unemployed),
      c.workforce >= rules.mood.unemploymentMinWorkforce && c.unemployed * 5 > c.workforce
        ? "warn"
        : undefined,
    );
    const vacant = Math.max(0, c.jobs - c.employed);
    this.set("vacant", String(vacant), vacant > 0 ? "warn" : undefined);
    this.set("sick", String(c.sick), c.sick > 0 ? "warn" : undefined);
    this.set("strikes", String(c.strikingBuildings), c.strikingBuildings > 0 ? "warn" : undefined);
    this.title(
      "treasury",
      `${i18n.t("hud.treasury")} — ${i18n.t("hud.lastMonth", { taxes: c.lastMonth.taxes, trade: c.lastMonth.trade, wages: c.lastMonth.wages })}`,
    );
    if (this.alert) {
      this.alert.hidden = state.monsters.length === 0;
      this.alert.textContent = `⚠️ ${i18n.t("hud.monsters", { count: state.monsters.length })}`;
    }
    if (this.taxSelect && document.activeElement !== this.taxSelect) {
      this.taxSelect.value = String(c.taxSetting);
      this.taxSelect.title = `${i18n.t("hud.tax")} : ${getTaxSetting(rules, c.taxSetting).mood} ${i18n.t("hud.mood")}`;
    }
  }

  private set(key: string, text: string, tone?: Tone): void {
    const cell = this.stats.get(key);
    if (!cell) return;
    if (cell.value.textContent !== text) cell.value.textContent = text;
    cell.root.classList.toggle("warn", tone === "warn");
    cell.root.classList.toggle("good", tone === "good");
  }

  private title(key: string, text: string): void {
    this.stats.get(key)?.root.setAttribute("title", text);
  }
}
