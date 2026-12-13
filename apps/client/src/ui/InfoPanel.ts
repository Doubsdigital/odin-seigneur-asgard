/** Fiche du bâtiment sélectionné : explique au joueur POURQUOI ça va ou ça coince. */

import {
  HOUSE_GOODS,
  efficiencyPercent,
  getBuildingRule,
  hasLabourAccess,
  isEliteHouse,
  entryNetwork,
  isHouse,
  linkedToEntry,
  requirementMet,
  avenuesToPave,
  sanctuaryRemaining,
} from "@odin/core";
import type { Building, GameState, Resource, Rules } from "@odin/core";
import type { Translator } from "@odin/i18n";
import { el } from "./dom";
import { BUILDING_ICONS, RESOURCE_ICONS } from "./icons";

export class InfoPanel {
  constructor(
    private readonly host: HTMLElement,
    private readonly onClose: () => void,
    private readonly onStorage: (
      building: number,
      resource: Resource,
      accept: boolean,
      empty: boolean,
      fetch: boolean,
    ) => void,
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
    if (
      isHouse(building, rules) &&
      building.hasRoad &&
      state.entry &&
      !linkedToEntry(state, rules, entryNetwork(state, rules), building)
    )
      line(i18n.t("inspect.notLinked"), "warn");

    // Halle de héros : conditions d'arrivée, cochées une à une.
    const hero = rules.heroes?.find((h) => h.hallId === building.type);
    if (hero) {
      const heroName = i18n.t(`hero.${hero.id}.name`);
      if (state.heroes.some((h) => h.id === hero.id)) {
        line(i18n.t("inspect.heroIsHere", { heroName }), "good");
      } else {
        line(i18n.t("inspect.heroReqs", { heroName }));
        for (const r of hero.requirements) {
          const ok = requirementMet(state, r);
          const text =
            r.kind === "population"
              ? i18n.t("inspect.reqPopulation", { min: r.min })
              : r.kind === "stock"
                ? i18n.t("inspect.reqStock", {
                    min: r.min,
                    resource: i18n.t(`resource.${r.resource}`),
                  })
                : r.kind === "building"
                  ? i18n.t("inspect.reqBuilding", {
                      building: i18n.t(`building.${r.building}.name`),
                    })
                  : r.kind === "elite"
                    ? i18n.t("inspect.reqElite", { min: r.min })
                    : i18n.t("inspect.reqFavor", { min: r.min, god: i18n.t(`god.${r.god}.name`) });
          line(`${ok ? "✅" : "❌"} ${text}`, ok ? "good" : "warn");
        }
      }
    }

    if (rule.pave) {
      const built = building.built.stone ?? 0;
      if (built >= rule.pave.stone) line(i18n.t("inspect.paved"), "good");
      else line(i18n.t("inspect.paving", { built, total: rule.pave.stone }), "warn");
    }
    if (rule.paving) {
      line(
        i18n.t("inspect.pavingQueue", {
          count: avenuesToPave(state, rules, building, rule.paving.range).length,
          here: building.goods.stone ?? 0,
        }),
      );
    }

    const sanctuary = rule.sanctuary;
    if (sanctuary) {
      if (sanctuaryRemaining(building, rules) === 0) {
        line(i18n.t("inspect.sanctuaryDone"), "good");
      } else {
        const total = Object.values(sanctuary.materials).reduce((s, n) => s + (n ?? 0), 0);
        const percent = Math.floor(((total - sanctuaryRemaining(building, rules)) * 100) / total);
        line(i18n.t("inspect.sanctuary", { percent }));
        for (const [r, n] of Object.entries(sanctuary.materials) as Array<[Resource, number]>) {
          line(
            `${RESOURCE_ICONS[r]} ${i18n.t("inspect.sanctuaryMaterial", {
              name: i18n.t(`resource.${r}`),
              built: building.built[r] ?? 0,
              total: n,
              here: building.goods[r] ?? 0,
            })}`,
          );
        }
      }
    }

    if (isHouse(building, rules)) {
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
        const needed = next.minAppeal ?? -Infinity;
        line(
          i18n.t("inspect.appeal", {
            appeal: building.appeal,
            needed: Number.isFinite(needed) ? needed : "–",
          }),
        );
        if (building.appeal < needed) line(i18n.t("inspect.appealLow"), "warn");
      }
      if (!building.needsMet.includes("heat")) line(i18n.t("event.cold"), "warn");
      if (building.residents > 0) {
        const daily = Math.ceil(building.residents / rules.food.residentsPerFoodUnit);
        const days = Math.floor(building.pantry / daily);
        line(
          days > 0 ? i18n.t("inspect.pantry", { days }) : i18n.t("inspect.pantryEmpty"),
          days > 0 ? undefined : "warn",
        );
      }
      const goods = HOUSE_GOODS.filter((g) => (building.goods[g] ?? 0) > 0).map(
        (g) => `${RESOURCE_ICONS[g]} ${building.goods[g] ?? 0}`,
      );
      if (goods.length) line(i18n.t("inspect.houseGoods", { goods: goods.join("  ") }));
      if (isEliteHouse(building, rules)) line(i18n.t("inspect.elite"));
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
      const gather = rule.production.gather;
      if (gather) {
        const out = state.walkers.filter(
          (w) => w.home === building.id && w.kind === "gatherer",
        ).length;
        const max = Math.ceil((gather.gatherers * efficiencyPercent(building, rules)) / 100);
        line(i18n.t("inspect.gatherersOut", { count: out, max }));
        if (gather.source === "field") {
          const percent = Math.floor((building.growth * 100) / (gather.sessions ?? 1));
          line(i18n.t("inspect.growth", { percent, load: gather.load, resource }));
        } else {
          line(i18n.t("inspect.trip", { load: gather.load, resource }));
        }
        if (building.noSource) line(i18n.t(`inspect.noSource.${gather.source}`), "warn");
      } else {
        line(i18n.t("inspect.production", { amount: rule.production.perDay, resource }));
      }
      if (rule.production.winterPercent === 0) line(i18n.t("inspect.winterStop"));
      const input = rule.production.input;
      if (input) {
        const amount = building.goods[input.resource] ?? 0;
        const material = i18n.t(`resource.${input.resource}`);
        line(
          amount > 0
            ? i18n.t("inspect.input", { amount, resource: material })
            : i18n.t("inspect.noInput", { resource: material }),
          amount > 0 ? undefined : "warn",
        );
      }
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
      for (const r of rule.storage.resources) {
        // Accepter → aller chercher → refuser → vider → accepter (réglages de Zeus).
        const emptying = building.emptying?.includes(r) ?? false;
        const fetching = building.fetching?.includes(r) ?? false;
        const accepted = !building.refused.includes(r);
        const [label, cls, next] = fetching
          ? [`⇩ ${i18n.t("inspect.fetching")}`, "toggle on", "inspect.refuse"]
          : accepted
            ? [`✓ ${i18n.t("inspect.accepted")}`, "toggle on", "inspect.fetch"]
            : emptying
              ? [`⇪ ${i18n.t("inspect.emptying")}`, "toggle", "inspect.accept"]
              : [`✗ ${i18n.t("inspect.refused")}`, "toggle", "inspect.empty"];
        const toggle = el("button", { class: cls, title: i18n.t(next) }, label);
        toggle.addEventListener("click", () => {
          if (fetching) this.onStorage(building.id, r, false, false, false);
          else if (accepted) this.onStorage(building.id, r, true, false, true);
          else if (emptying) this.onStorage(building.id, r, true, false, false);
          else this.onStorage(building.id, r, false, true, false);
        });
        lines.push(
          el(
            "p",
            { class: "storage-row" },
            `${RESOURCE_ICONS[r]} ${i18n.t("inspect.goods", {
              resource: i18n.t(`resource.${r}`),
              amount: building.goods[r] ?? 0,
              capacity: rule.storage.capacity ?? "∞",
            })} `,
            toggle,
          ),
        );
      }
    }
    if (rule.supply) {
      // Un étal par bien vendu (nourriture, laine, huile, hydromel).
      for (const r of rule.supply.goods ?? (["food"] as Resource[])) {
        line(
          `${RESOURCE_ICONS[r]} ${i18n.t("inspect.goods", {
            resource: i18n.t(`resource.${r}`),
            amount: building.goods[r] ?? 0,
            capacity: rule.supply.capacity,
          })}`,
        );
      }
      if (state.walkers.some((w) => w.home === building.id && w.kind === "buyer"))
        line(i18n.t("inspect.buyerOut"));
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
    if (rule.fireRisk && !(isHouse(building, rules) && building.residents === 0)) {
      line(
        i18n.t("inspect.fireRisk", { risk: building.risk }),
        building.risk >= 75 ? "warn" : undefined,
      );
    }
    if (rule.collapseRisk) {
      const damage = building.damage ?? 0;
      line(i18n.t("inspect.collapseRisk", { risk: damage }), damage >= 75 ? "warn" : undefined);
    }
    if (building.roadblock) line(i18n.t("inspect.roadblock"));
    if (rule.roamer?.performers) {
      const n = building.performers ?? 0;
      line(i18n.t("inspect.performers", { count: n }), n === 0 ? "warn" : undefined);
    }
    if (rule.school) {
      line(
        i18n.t("inspect.school", {
          venues: rule.school.venues.map((v) => i18n.t(`building.${v}.name`)).join(", "),
        }),
      );
    }
    if (rule.appeal) {
      const v = rule.appeal.value;
      line(
        i18n.t("inspect.appealEffect", { value: v > 0 ? `+${v}` : v, range: rule.appeal.range }),
        v > 0 ? "good" : "warn",
      );
    }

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
