/** Fiche du bâtiment sélectionné : explique au joueur POURQUOI ça va ou ça coince. */

import { efficiencyPercent, getBuildingRule } from "@odin/core";
import type { Building, Rules } from "@odin/core";
import type { Translator } from "@odin/i18n";
import { el } from "./dom";

export class InfoPanel {
  constructor(
    private readonly host: HTMLElement,
    private readonly onClose: () => void,
  ) {}

  hide(): void {
    this.host.hidden = true;
  }

  show(building: Building, rules: Rules, i18n: Translator): void {
    const rule = getBuildingRule(rules, building.type);
    const lines: HTMLElement[] = [];
    const line = (text: string, warn = false): void => {
      lines.push(el("p", { class: warn ? "warn" : undefined }, text));
    };

    if (!building.hasRoad && rule.needsRoad) line(i18n.t("inspect.noRoad"), true);
    if (building.onStrike) line(i18n.t("inspect.onStrike"), true);

    if (building.type === rules.houseBuildingId) {
      const level = rules.housingLevels[building.level];
      const next = rules.housingLevels[building.level + 1];
      const needs = (list: readonly string[]): string =>
        list.length ? list.map((n) => i18n.t(`need.${n}`)).join(", ") : i18n.t("inspect.none");
      if (level) {
        line(i18n.t("inspect.level", { level: i18n.t(`housing.${level.id}`) }));
        line(
          i18n.t("inspect.residents", { residents: building.residents, capacity: level.capacity }),
        );
      }
      line(i18n.t("inspect.needsMet", { needs: needs(building.needsMet) }));
      if (next) {
        const missing = next.needs.filter((n) => !building.needsMet.includes(n));
        if (missing.length) line(i18n.t("inspect.needsMissing", { needs: needs(missing) }), true);
      }
      if (building.sick > 0) line(i18n.t("inspect.sick", { sick: building.sick }), true);
    } else if (rule.employees > 0) {
      line(
        `${i18n.t("inspect.workers", { workers: building.workers, employees: rule.employees })} (${efficiencyPercent(building, rules)} %)`,
        building.workers < rule.employees,
      );
    }

    const close = el("button", { class: "close", "aria-label": "×" }, "×");
    close.addEventListener("click", this.onClose);
    this.host.replaceChildren(
      close,
      el("h3", {}, i18n.t(`building.${building.type}.name`)),
      el("p", {}, i18n.t(`building.${building.type}.desc`)),
      ...lines,
    );
    this.host.hidden = false;
  }
}
