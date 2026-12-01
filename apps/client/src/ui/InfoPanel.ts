/** Fiche du bâtiment sélectionné : explique au joueur POURQUOI ça va ou ça coince. */

import { efficiencyPercent, getBuildingRule, hasLabourAccess } from "@odin/core";
import type { Building, GameState, Rules } from "@odin/core";
import type { Translator } from "@odin/i18n";
import { el } from "./dom";
import { BUILDING_ICONS } from "./icons";

export class InfoPanel {
  constructor(
    private readonly host: HTMLElement,
    private readonly onClose: () => void,
  ) {}

  hide(): void {
    this.host.hidden = true;
  }

  show(building: Building, state: GameState, rules: Rules, i18n: Translator): void {
    const rule = getBuildingRule(rules, building.type);
    const lines: HTMLElement[] = [];
    const line = (text: string, tone?: "warn" | "good"): void => {
      lines.push(el("p", { class: tone }, text));
    };
    const needs = (list: readonly string[]): string =>
      list.length ? list.map((n) => i18n.t(`need.${n}`)).join(", ") : i18n.t("inspect.none");

    if (!building.hasRoad && rule.needsRoad) line(i18n.t("inspect.noRoad"), "warn");
    if (building.onStrike) line(i18n.t("inspect.onStrike"), "warn");

    if (building.type === rules.houseBuildingId) {
      const level = rules.housingLevels[building.level];
      const next = rules.housingLevels[building.level + 1];
      if (level) {
        line(i18n.t("inspect.level", { level: i18n.t(`housing.${level.id}`) }));
        line(
          i18n.t("inspect.residents", { residents: building.residents, capacity: level.capacity }),
        );
      }
      line(
        i18n.t("inspect.needsMet", { needs: needs(building.needsMet.filter((n) => n !== "heat")) }),
      );
      if (next) {
        const missing = next.needs.filter((n) => !building.needsMet.includes(n));
        if (missing.length) line(i18n.t("inspect.needsMissing", { needs: needs(missing) }), "warn");
      }
      if (!building.needsMet.includes("heat")) line(i18n.t("event.cold"), "warn");
      if (building.incoming > 0)
        line(i18n.t("inspect.incoming", { count: building.incoming }), "good");
      if (building.sick > 0) line(i18n.t("inspect.sick", { sick: building.sick }), "warn");
    } else if (rule.employees > 0) {
      if (!hasLabourAccess(building, state.tick)) line(i18n.t("inspect.noLabour"), "warn");
      line(
        `${i18n.t("inspect.workers", { workers: building.workers, employees: rule.employees })} (${efficiencyPercent(building, rules)} %)`,
        building.workers < rule.employees ? "warn" : undefined,
      );
    }

    if (rule.production) {
      const resource = i18n.t(`resource.${rule.production.resource}`);
      line(i18n.t("inspect.production", { amount: rule.production.perDay, resource }));
      if (rule.production.winterPercent === 0) line(i18n.t("inspect.winterStop"));
      line(i18n.t("inspect.stored", { amount: building.stored, resource }));
      if (building.hasRoad) {
        line(
          building.delivering ? i18n.t("inspect.delivering") : i18n.t("inspect.noStorage"),
          building.delivering ? "good" : "warn",
        );
      }
    }
    if (rule.storage) {
      const resources = rule.storage.resources.map((r) => i18n.t(`resource.${r}`)).join(", ");
      line(i18n.t("inspect.storage", { resources }));
    }
    if (rule.roamer) {
      const walking = state.walkers.some((w) => w.home === building.id && w.kind === "service");
      line(
        i18n.t(walking ? "inspect.roamerOut" : "inspect.roamerHome", {
          walker: i18n.t(`walker.${rule.roamer.service}`),
        }),
      );
    }
    if (rule.temple) {
      line(
        i18n.t("inspect.temple", {
          god: i18n.t(`god.${rule.temple.god}.name`),
          favor: state.gods[rule.temple.god] ?? 0,
        }),
      );
    }
    if (rule.defense)
      line(i18n.t("inspect.defense", { power: rule.defense.power, radius: rule.defense.radius }));

    const close = el("button", { class: "close", "aria-label": i18n.t("menu.close") }, "×");
    close.addEventListener("click", this.onClose);
    this.host.replaceChildren(
      close,
      el(
        "h3",
        {},
        `${BUILDING_ICONS[building.type] ?? ""} ${i18n.t(`building.${building.type}.name`)}`,
      ),
      el("p", { class: "desc" }, i18n.t(`building.${building.type}.desc`)),
      ...lines,
    );
    this.host.hidden = false;
  }
}
