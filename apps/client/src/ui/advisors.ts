/**
 * Conseillers (comme dans Zeus) : chaque écran explique un pan de la cité.
 * C'est ici, et non dans la barre du haut, que l'on trouve le détail des stocks,
 * de l'emploi et des finances.
 */

import {
  RESOURCES,
  alliedDefense,
  cityDefense,
  getBuildingRule,
  getDifficulty,
  getWageSetting,
  isHouse,
} from "@odin/core";
import type { Building, GameState, Need, Rules } from "@odin/core";
import type { Translator } from "@odin/i18n";
import { el } from "./dom";
import { BUILDING_ICONS, GOLD, RESOURCE_ICONS } from "./icons";
import { ADVISORS } from "./SidePanel";
import { worldPanel } from "./world";
import type { WorldActions } from "./world";
import type { AdvisorId } from "./SidePanel";

export interface AdvisorActions {
  onTab(id: AdvisorId): void;
  onTax(setting: number): void;
  onWage(setting: number): void;
  onTribute(): void;
  world: WorldActions;
  onClose(): void;
}

function table(head: string[], rows: Array<Array<string | number>>): HTMLElement {
  return el(
    "table",
    { class: "advisor-table" },
    el("thead", {}, el("tr", {}, ...head.map((h) => el("th", {}, h)))),
    el("tbody", {}, ...rows.map((r) => el("tr", {}, ...r.map((c) => el("td", {}, String(c)))))),
  );
}

function tabs(current: AdvisorId, i18n: Translator, a: AdvisorActions): HTMLElement {
  return el(
    "div",
    { class: "advisor-tabs" },
    ...ADVISORS.map(([id, icon]) => {
      const b = el(
        "button",
        { class: id === current ? "active" : "", title: i18n.t(`advisor.${id}.title`) },
        icon,
      );
      b.addEventListener("click", () => a.onTab(id));
      return b;
    }),
    closeButton(i18n, a),
  );
}

function closeButton(i18n: Translator, a: AdvisorActions): HTMLElement {
  const b = el("button", { class: "close", title: i18n.t("menu.close") }, "✕");
  b.addEventListener("click", () => a.onClose());
  return b;
}

const houses = (state: GameState, rules: Rules): Building[] =>
  state.buildings.filter((b) => isHouse(b, rules) && b.residents > 0);

const SOURCED_NEEDS: readonly Need[] = ["wool", "oil", "mead", "bath", "culture"];

/** Besoins qui bloquent l'évolution des maisons : besoin → nombre de maisons. */
function blockingNeeds(state: GameState, rules: Rules): Map<Need, number> {
  const blocked = new Map<Need, number>();
  for (const h of houses(state, rules)) {
    const next = rules.housingLevels[h.level + 1];
    if (!next) continue;
    for (const need of next.needs) {
      if (!h.needsMet.includes(need)) blocked.set(need, (blocked.get(need) ?? 0) + 1);
    }
  }
  return blocked;
}

function overview(state: GameState, rules: Rules, i18n: Translator): Node[] {
  const c = state.city;
  const advice: string[] = [];
  if (state.monsters.length > 0)
    advice.push(i18n.t("hud.monsters", { count: state.monsters.length }));
  if (c.famine) advice.push(i18n.t("hud.famineAlert"));
  if (c.cold) advice.push(i18n.t("hud.coldAlert"));
  for (const [need, count] of [...blockingNeeds(state, rules)].sort((a, b) => b[1] - a[1])) {
    // Biens et services de la phase B : rappeler la chaîne à construire.
    const source = SOURCED_NEEDS.includes(need) ? i18n.t(`advisor.source.${need}`) : null;
    advice.push(
      source
        ? i18n.t("advisor.blockedSource", { count, need: i18n.t(`need.${need}`), source })
        : i18n.t("advisor.blocked", { count, need: i18n.t(`need.${need}`) }),
    );
  }
  const ugly = houses(state, rules).filter((h) => {
    const next = rules.housingLevels[h.level + 1];
    return next?.minAppeal !== undefined && h.appeal < next.minAppeal;
  }).length;
  if (ugly > 0) advice.push(i18n.t("advisor.appealBlocked", { count: ugly }));
  if (rules.economy.taxNeedsCollector) {
    if (!state.buildings.some((b) => b.type === "royal_hall")) {
      advice.push(i18n.t("advisor.noHall"));
    } else {
      const month = rules.time.ticksPerDay * rules.time.daysPerMonth;
      const untaxed = houses(state, rules).filter(
        (h) => (h.access.tax ?? -1) <= state.tick - month,
      ).length;
      if (untaxed > 0) advice.push(i18n.t("advisor.untaxed", { count: untaxed }));
    }
  }
  const burning = state.buildings.filter((b) => b.risk >= 75).length;
  if (burning > 0) advice.push(i18n.t("advisor.fireDanger", { count: burning }));
  const crumbling = state.buildings.filter((b) => (b.damage ?? 0) >= 75).length;
  if (crumbling > 0) advice.push(i18n.t("advisor.collapseDanger", { count: crumbling }));
  const vacant = Math.max(0, c.jobs - c.employed);
  if (vacant > 0) advice.push(i18n.t("advisor.vacant", { count: vacant }));
  if (c.unemployed * 5 > c.workforce && c.workforce > 20)
    advice.push(i18n.t("advisor.unemployed", { count: c.unemployed }));
  const waiting = state.buildings.filter(
    (b) => getBuildingRule(rules, b.type).production && !b.delivering && b.workers > 0,
  ).length;
  if (waiting > 0) advice.push(i18n.t("advisor.notDelivering", { count: waiting }));
  if (advice.length === 0) advice.push(i18n.t("advisor.allGood"));
  return [
    table(
      [i18n.t("advisor.indicator"), i18n.t("advisor.value")],
      [
        [`👥 ${i18n.t("hud.population")}`, c.population],
        [`🙂 ${i18n.t("hud.mood")}`, `${c.mood} → ${c.moodTarget}`],
        [`${GOLD} ${i18n.t("hud.treasury")}`, c.treasury],
        ...RESOURCES.map((r) => [`${RESOURCE_ICONS[r]} ${i18n.t(`hud.${r}`)}`, c.stock[r]]),
      ],
    ),
    el("h3", {}, i18n.t("advisor.advice")),
    el("ul", { class: "advice" }, ...advice.map((a) => el("li", {}, a))),
  ];
}

function population(state: GameState, rules: Rules, i18n: Translator): Node[] {
  const c = state.city;
  const list = houses(state, rules);
  const rows = rules.housingLevels.map((level, i) => {
    const at = list.filter((h) => h.level === i);
    return [
      i18n.t(`housing.${level.id}`),
      at.length,
      at.reduce((s, h) => s + h.residents, 0),
      at.length * level.capacity,
    ];
  });
  const incoming = state.buildings.reduce((s, b) => s + b.incoming, 0);
  const empty = state.buildings.filter((b) => isHouse(b, rules) && b.residents === 0).length;
  return [
    el(
      "p",
      {},
      i18n.t("advisor.popSummary", { population: c.population, incoming, empty, sick: c.sick }),
    ),
    el("p", {}, `🙂 ${i18n.t("hud.moodTrend", { target: c.moodTarget })} (${c.mood})`),
    table(
      [
        i18n.t("advisor.level"),
        i18n.t("advisor.houses"),
        i18n.t("advisor.residents"),
        i18n.t("advisor.capacity"),
      ],
      rows,
    ),
  ];
}

function labour(state: GameState, rules: Rules, i18n: Translator): Node[] {
  const c = state.city;
  const byType = new Map<
    string,
    { count: number; workers: number; needed: number; strike: number }
  >();
  for (const b of state.buildings) {
    const employees = getBuildingRule(rules, b.type).employees;
    if (employees <= 0) continue;
    const e = byType.get(b.type) ?? { count: 0, workers: 0, needed: 0, strike: 0 };
    e.count += 1;
    e.workers += b.workers;
    e.needed += employees;
    if (b.onStrike) e.strike += 1;
    byType.set(b.type, e);
  }
  return [
    el(
      "p",
      {},
      i18n.t("advisor.labourSummary", {
        workforce: c.workforce,
        employed: c.employed,
        jobs: c.jobs,
        unemployed: c.unemployed,
      }),
    ),
    table(
      [
        i18n.t("advisor.building"),
        i18n.t("advisor.count"),
        i18n.t("hud.workers"),
        i18n.t("hud.strikes"),
      ],
      [...byType].map(([type, e]) => [
        `${BUILDING_ICONS[type] ?? ""} ${i18n.t(`building.${type}.name`)}`,
        e.count,
        `${e.workers} / ${e.needed}`,
        e.strike,
      ]),
    ),
  ];
}

function storage(state: GameState, rules: Rules, i18n: Translator): Node[] {
  const c = state.city;
  const stores = state.buildings.filter((b) => getBuildingRule(rules, b.type).storage);
  return [
    table(
      [i18n.t("advisor.resource"), i18n.t("advisor.stock"), i18n.t("advisor.reserve")],
      RESOURCES.map((r) => [
        `${RESOURCE_ICONS[r]} ${i18n.t(`hud.${r}`)}`,
        c.stock[r],
        c.reserve[r] ?? 0,
      ]),
    ),
    el("p", { class: "muted" }, i18n.t("advisor.reserveHint")),
    el("h3", {}, i18n.t("advisor.stores")),
    table(
      [i18n.t("advisor.building"), i18n.t("advisor.content")],
      stores.map((b) => {
        const rule = getBuildingRule(rules, b.type).storage;
        const content = (rule?.resources ?? [])
          .map(
            (r) =>
              `${RESOURCE_ICONS[r]} ${b.goods[r] ?? 0}${rule?.capacity ? `/${rule.capacity}` : ""}`,
          )
          .join("  ");
        return [
          `${BUILDING_ICONS[b.type] ?? ""} ${i18n.t(`building.${b.type}.name`)} (${b.x},${b.y})`,
          content,
        ];
      }),
    ),
  ];
}

function finance(state: GameState, rules: Rules, i18n: Translator, a: AdvisorActions): Node[] {
  const c = state.city;
  const difficulty = getDifficulty(rules, c.difficulty);
  const select = el("select", { "aria-label": i18n.t("hud.tax") });
  rules.economy.taxSettings.forEach((setting, index) => {
    const mood = setting.mood + (difficulty.taxMoodDelta[index] ?? 0);
    select.append(
      el(
        "option",
        { value: index },
        `${i18n.t(`tax.${setting.id}`)} — ${setting.percent} % (${i18n.t("hud.mood")} ${mood >= 0 ? "+" : ""}${mood})`,
      ),
    );
  });
  select.value = String(c.taxSetting);
  select.addEventListener("change", () => a.onTax(Number(select.value)));
  const wage = el("select", { "aria-label": i18n.t("hud.wage") });
  rules.economy.wageSettings.forEach((setting, index) => {
    const pay = ((rules.economy.wagePerWorkerPerMonth * setting.percent) / 100).toLocaleString(
      i18n.locale,
      { maximumFractionDigits: 1 },
    );
    const workers = difficulty.workforcePercent[index] ?? 0;
    wage.append(
      el(
        "option",
        { value: index },
        i18n.t("advisor.wageOption", { name: i18n.t(`wage.${setting.id}`), pay, workers }),
      ),
    );
  });
  wage.value = String(c.wageSetting);
  wage.addEventListener("change", () => a.onWage(Number(wage.value)));
  const lowWages = getWageSetting(rules, c.wageSetting).blocksImmigration === true;
  const m = c.lastMonth;
  return [
    el("p", {}, `${GOLD} ${i18n.t("hud.treasury")} : `, el("b", {}, String(c.treasury))),
    el("label", { class: "row" }, `${i18n.t("hud.tax")} `, select),
    el("label", { class: "row" }, `${i18n.t("hud.wage")} `, wage),
    ...(lowWages ? [el("p", { class: "warn" }, i18n.t("advisor.lowWages"))] : []),
    el(
      "p",
      { class: "hint" },
      i18n.t("advisor.difficultyLine", { name: i18n.t(`difficulty.${c.difficulty}.name`) }),
    ),
    el("h3", {}, i18n.t("advisor.lastMonth")),
    table(
      [i18n.t("advisor.item"), GOLD],
      [
        [i18n.t("advisor.taxes"), `+${m.taxes}`],
        [i18n.t("advisor.trade"), m.trade >= 0 ? `+${m.trade}` : `−${-m.trade}`],
        [i18n.t("advisor.wages"), `−${m.wages}`],
        [i18n.t("advisor.balance"), m.balance >= 0 ? `+${m.balance}` : String(m.balance)],
      ],
    ),
  ];
}

/** Armée : garnison, flotte, pillards annoncés et tribut. */
function army(state: GameState, rules: Rules, i18n: Translator, a: AdvisorActions): Node[] {
  const r = rules.army;
  const defense = cityDefense(state, rules);
  const halls = r ? state.buildings.filter((b) => b.type === r.hall).length : 0;
  const yards = r ? state.buildings.filter((b) => b.type === r.shipyard).length : 0;
  const nodes: Node[] = [
    el("p", { class: "muted" }, i18n.t("army.hint")),
    table(
      [i18n.t("army.unit"), i18n.t("army.count"), i18n.t("army.power")],
      [
        [
          `🪓 ${i18n.t("army.huscarls")}`,
          r ? `${state.huscarls} / ${halls * r.huscarlsPerHall}` : 0,
          r ? state.huscarls * r.huscarlPower : 0,
        ],
        [
          `⛵ ${i18n.t("army.drakkars")}`,
          r ? `${state.drakkars} / ${yards * r.drakkarsPerYard}` : 0,
          r ? state.drakkars * r.drakkarPower : 0,
        ],
        [`🤝 ${i18n.t("army.allies")}`, state.world.allies.length, alliedDefense(state, rules)],
        [
          `🛡️ ${i18n.t("army.garrison")}`,
          "",
          defense -
            alliedDefense(state, rules) -
            (r ? state.huscarls * r.huscarlPower + state.drakkars * r.drakkarPower : 0),
        ],
        [i18n.t("army.total"), "", defense],
      ],
    ),
  ];
  if (r) {
    nodes.push(
      el(
        "p",
        { class: "muted" },
        i18n.t("army.costs", {
          weapons: r.weaponsPerHuscarl,
          upkeep: r.upkeepPerMonth,
          wood: r.drakkarWood,
        }),
      ),
    );
    if (halls === 0) nodes.push(el("p", { class: "warn" }, i18n.t("army.noHall")));
    else if (
      state.huscarls < halls * r.huscarlsPerHall &&
      state.city.stock.weapons < r.weaponsPerHuscarl
    )
      nodes.push(el("p", { class: "warn" }, i18n.t("army.noWeapons")));
  }
  const inv = state.invasion;
  if (!inv) {
    nodes.push(el("p", {}, `🌊 ${i18n.t("army.calm", { repelled: state.invasionsRepelled })}`));
    return nodes;
  }
  const days = Math.max(0, Math.ceil((inv.arrives - state.tick) / rules.time.ticksPerDay));
  const strong = defense >= inv.strength;
  nodes.push(
    el(
      "p",
      { class: strong ? "" : "warn" },
      `🏴 ${i18n.t("army.raiders", { strength: inv.strength, days })} ${
        strong ? i18n.t("army.weWin") : i18n.t("army.weLose")
      }`,
    ),
  );
  if (!state.pendingTribute) {
    const pay = el(
      "button",
      { class: "primary" },
      `${GOLD} ${i18n.t("army.payTribute", { gold: inv.tribute })}`,
    ) as HTMLButtonElement;
    pay.disabled = state.city.treasury < inv.tribute;
    pay.addEventListener("click", () => a.onTribute());
    nodes.push(pay);
  }
  return nodes;
}

export function advisorPanel(
  id: Exclude<AdvisorId, "gods" | "objectives">,
  state: GameState,
  rules: Rules,
  i18n: Translator,
  a: AdvisorActions,
): Node[] {
  const body =
    id === "overview"
      ? overview(state, rules, i18n)
      : id === "population"
        ? population(state, rules, i18n)
        : id === "labour"
          ? labour(state, rules, i18n)
          : id === "storage"
            ? storage(state, rules, i18n)
            : id === "army"
              ? army(state, rules, i18n, a)
              : id === "world"
                ? worldPanel(state, rules, i18n, a.world)
                : finance(state, rules, i18n, a);
  return [tabs(id, i18n, a), el("h2", {}, i18n.t(`advisor.${id}.title`)), ...body];
}

/** Onglets à placer en tête des écrans des dieux et des objectifs. */
export function advisorTabs(id: AdvisorId, i18n: Translator, a: AdvisorActions): HTMLElement {
  return tabs(id, i18n, a);
}
