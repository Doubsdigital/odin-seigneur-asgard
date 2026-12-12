/**
 * Barre du haut, sobre comme dans Zeus : menu, trésor, population, moral,
 * alertes, date et vitesse. Le détail (stocks, emploi, impôts…) est chez les
 * conseillers du panneau de droite ; les stocks se voient dans la cité même.
 */

import { dateFromTick, isWinterMonth } from "@odin/core";
import type { GameState, Rules } from "@odin/core";
import type { Translator } from "@odin/i18n";
import { el } from "./dom";
import { GOLD } from "./icons";

export interface HudActions {
  onSpeed(speed: number): void;
  onMenu(): void;
  /** Tourne la carte d'un quart de tour (+1 sens horaire, −1 inverse). */
  onRotate(step: number): void;
  /** Tourne le prochain bâtiment à poser. */
  onRotateBuilding(): void;
  /** Coupe ou remet la musique et les bruitages ; renvoie l'état. */
  onToggleSound(): boolean;
  onToggleVoice(): boolean;
  /** Ouvre un conseiller (clic sur un indicateur). */
  onAdvisor(tab: string): void;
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
  private pauseButton: HTMLButtonElement | null = null;
  private speedValue: HTMLElement | null = null;
  private speed = 1;
  private alerts: HTMLElement | null = null;

  constructor(
    private readonly host: HTMLElement,
    private readonly actions: HudActions,
  ) {}

  /** (Re)construit la barre, notamment après un changement de langue. */
  /** État du son au démarrage (pour l'aspect du bouton). */
  soundOn = true;
  voiceOn = true;

  build(i18n: Translator, _rules: Rules, speed: number): void {
    this.host.replaceChildren();
    this.stats.clear();
    const stat = (key: string, icon: string, title: string, advisor?: string): HTMLElement => {
      const value = el("b", {}, "–");
      const root = el(
        advisor ? "button" : "span",
        { class: "stat", title, "aria-label": title },
        `${icon} `,
        value,
      );
      if (advisor) root.addEventListener("click", () => this.actions.onAdvisor(advisor));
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

    const sound = button(
      "🎵",
      i18n.t("hud.sound"),
      () => {
        sound.classList.toggle("muted", !this.actions.onToggleSound());
      },
      "speed",
    );
    sound.classList.toggle("muted", !this.soundOn);
    const voice = button(
      "🗣️",
      i18n.t("hud.voice"),
      () => {
        voice.classList.toggle("muted", !this.actions.onToggleVoice());
      },
      "speed",
    );
    voice.classList.toggle("muted", !this.voiceOn);

    this.pauseButton = button(
      "⏸",
      i18n.t("hud.pause"),
      () => this.actions.onSpeed(this.speed === 0 ? -1 : 0),
      "speed",
    );
    this.speedValue = el("span", { class: "speed-value", title: i18n.t("hud.speed") }, "");
    const speedGroup = el(
      "span",
      { class: "speed-group" },
      this.pauseButton,
      button(
        "−",
        i18n.t("hud.slower"),
        () => this.actions.onSpeed(stepSpeed(this.speed, -1)),
        "speed",
      ),
      this.speedValue,
      button(
        "+",
        i18n.t("hud.faster"),
        () => this.actions.onSpeed(stepSpeed(this.speed, 1)),
        "speed",
      ),
    );
    this.setSpeed(speed);
    this.alerts = el("span", { class: "alerts" });

    this.host.append(
      button("☰", i18n.t("menu.menu"), () => this.actions.onMenu(), "menu"),
      stat("treasury", GOLD, i18n.t("hud.treasury"), "finance"),
      stat("population", "👥", i18n.t("hud.population"), "population"),
      stat("mood", "🙂", i18n.t("hud.mood"), "population"),
      this.alerts,
      el("span", { class: "spacer" }),
      stat("date", "📅", ""),
      el(
        "span",
        { class: "speed-group" },
        button("⟲", i18n.t("hud.rotateLeft"), () => this.actions.onRotate(-1), "speed"),
        button("⟳", i18n.t("hud.rotateRight"), () => this.actions.onRotate(1), "speed"),
        button("🏠↻", i18n.t("hud.rotateBuilding"), () => this.actions.onRotateBuilding(), "speed"),
        sound,
        voice,
      ),
      speedGroup,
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

    // Alertes : seulement ce qui demande d'agir (cliquables vers le conseiller).
    const alerts: Array<[string, string, string]> = [];
    if (state.monsters.length > 0)
      alerts.push(["⚠️", i18n.t("hud.monsters", { count: state.monsters.length }), "overview"]);
    if (c.famine) alerts.push(["🌾", i18n.t("hud.famineAlert"), "storage"]);
    if (c.cold) alerts.push(["❄️", i18n.t("hud.coldAlert"), "storage"]);
    if (c.strikingBuildings > 0)
      alerts.push(["✊", i18n.t("hud.strikes") + ` : ${c.strikingBuildings}`, "labour"]);
    if (c.treasury < 0) alerts.push(["⛁", i18n.t("hud.debtAlert"), "finance"]);
    const key = alerts.map((a) => a[1]).join("|");
    if (this.alerts && this.alerts.dataset["key"] !== key) {
      this.alerts.dataset["key"] = key;
      this.alerts.replaceChildren(
        ...alerts.map(([icon, text, tab]) => {
          const b = el("button", { class: "alert", title: text, "aria-label": text }, icon);
          b.addEventListener("click", () => this.actions.onAdvisor(tab));
          return b;
        }),
      );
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
