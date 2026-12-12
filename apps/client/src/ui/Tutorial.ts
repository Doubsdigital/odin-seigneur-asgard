/**
 * Conseils de la völva : un tutoriel par étapes, chacune validée en observant
 * la partie (pas de script figé : le joueur peut faire dans l'ordre qu'il veut).
 */

import type { GameState, Rules } from "@odin/core";
import type { Translator } from "@odin/i18n";
import { el } from "./dom";

interface Step {
  id: string;
  /** `baseRoads` : chemins déjà posés au début (la route d'entrée). */
  done(state: GameState, rules: Rules, baseRoads: number): boolean;
}

const count = (state: GameState, type: string): number =>
  state.buildings.filter((b) => b.type === type).length;

const STEPS: Step[] = [
  { id: "road", done: (s, r, base) => count(s, r.roadBuildingId) >= base + 5 },
  { id: "houses", done: (s, r) => count(s, r.houseBuildingId) >= 4 },
  { id: "well", done: (s) => count(s, "well") >= 1 },
  { id: "royalHall", done: (s) => count(s, "royal_hall") >= 1 },
  { id: "woodcutter", done: (s) => count(s, "woodcutter") >= 1 },
  { id: "storehouse", done: (s) => count(s, "storehouse") >= 1 },
  {
    id: "farm",
    done: (s) => count(s, "barley_farm") + count(s, "fishing_hut") + count(s, "hunting_lodge") >= 1,
  },
  { id: "granary", done: (s) => count(s, "granary") >= 1 },
  { id: "watch", done: (s) => count(s, "watch_house") >= 1 },
  { id: "market", done: (s) => count(s, "market") >= 1 },
  { id: "temple", done: (s) => s.buildings.some((b) => b.type.startsWith("temple_")) },
  { id: "guard", done: (s) => count(s, "guard_post") >= 1 },
];

export class Tutorial {
  private enabled = false;
  private finishedShown = false;
  /** Au moins une étape a été montrée pendant cette partie. */
  private sawStep = false;
  /** Chemins présents quand le tutoriel commence (route d'entrée offerte). */
  private baseRoads: number | null = null;

  constructor(
    private readonly host: HTMLElement,
    private readonly onDisable: () => void,
  ) {}

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    this.finishedShown = false;
    this.sawStep = false;
    this.baseRoads = null;
    if (!enabled) this.host.hidden = true;
  }

  update(state: GameState, rules: Rules, i18n: Translator): void {
    if (!this.enabled) return;
    this.baseRoads ??= count(state, rules.roadBuildingId);
    const base = this.baseRoads;
    const step = STEPS.find((s) => !s.done(state, rules, base));
    // Partie déjà avancée : inutile d'annoncer la fin d'un tutoriel jamais suivi.
    if (!step && !this.sawStep) {
      this.setEnabled(false);
      return;
    }
    if (step) this.sawStep = true;
    const index = step ? STEPS.indexOf(step) + 1 : STEPS.length;
    const text = step ? i18n.t(`tutorial.${step.id}`) : i18n.t("tutorial.done");
    const key = `${i18n.locale}:${step?.id ?? "done"}`;
    if (this.host.dataset.key === key && !this.host.hidden) return;

    const skip = el("button", { class: "skip" }, i18n.t("tutorial.skip"));
    skip.addEventListener("click", () => {
      this.setEnabled(false);
      this.onDisable();
    });
    this.host.dataset.key = key;
    this.host.replaceChildren(
      el("div", { class: "who" }, `🔮 ${i18n.t("tutorial.title")} · ${index}/${STEPS.length}`),
      el("p", {}, text),
      skip,
    );
    this.host.hidden = false;
    if (!step && !this.finishedShown) {
      this.finishedShown = true;
      window.setTimeout(() => {
        if (this.host.dataset.key === key) this.setEnabled(false);
      }, 8000);
    }
  }
}
