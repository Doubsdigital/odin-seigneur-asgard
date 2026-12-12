/**
 * Conseiller « Monde » (comme la carte du monde de Zeus) : les cités voisines,
 * ce qu'elles achètent et vendent, les routes commerciales et les ordres de
 * commerce de chaque ressource.
 */

import { RESOURCES, cityGarrison, expeditionDays, salePrice, tradePrice } from "@odin/core";
import type { GameState, Resource, Rules, WorldCityRule } from "@odin/core";
import type { Translator } from "@odin/i18n";
import { el } from "./dom";
import { GOLD, RESOURCE_ICONS } from "./icons";

export interface WorldActions {
  onOpenRoute(city: string): void;
  onTradeOrder(resource: Resource, mode: "none" | "sell" | "buy", keep: number): void;
  /** Redessine le panneau (sélection d'une cité sur la carte). */
  onRefresh(): void;
  onFulfill(): void;
  onGift(city: string): void;
  onExpedition(city: string, huscarls: number, drakkars: number): void;
}

const SVG = "http://www.w3.org/2000/svg";
let selected: string | null = null;

function svg<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Record<string, string | number>,
): SVGElementTagNameMap[K] {
  const node = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  return node;
}

/** Côtes stylisées (Scandinavie, Bretagne, Irlande, continent) sur une carte 0–100. */
const LANDS = [
  "30,8 44,2 62,4 74,14 70,30 66,46 58,54 52,50 50,40 44,46 36,40 32,28",
  "60,4 80,2 96,10 98,40 88,48 76,44 72,30",
  "40,56 52,54 50,62 46,66 40,64",
  "18,48 28,50 30,62 26,74 18,72 16,60",
  "4,54 12,52 14,62 8,66 3,62",
  "34,70 50,68 70,66 98,62 100,100 30,100",
];

const ATTITUDE_COLOR: Record<WorldCityRule["attitude"], string> = {
  friendly: "#3f8f4f",
  neutral: "#c89b3c",
  rival: "#b5402e",
};

function map(state: GameState, rules: Rules, i18n: Translator, a: WorldActions): SVGSVGElement {
  const root = svg("svg", { viewBox: "0 0 100 100", class: "world-map", role: "img" });
  root.append(svg("rect", { x: 0, y: 0, width: 100, height: 100, fill: "#2c5a7a" }));
  for (const points of LANDS) {
    root.append(
      svg("polygon", { points, fill: "#7d8a5a", stroke: "#5a6440", "stroke-width": 0.4 }),
    );
  }
  const home = rules.world.home;
  for (const c of rules.world.cities) {
    if (!state.world.routes.includes(c.id)) continue;
    root.append(
      svg("line", {
        x1: home.x,
        y1: home.y,
        x2: c.x,
        y2: c.y,
        // Route de terre (caravanes) en ocre plein, route de mer en pointillés clairs.
        stroke: c.land ? "#c89a5a" : "#f0d890",
        "stroke-width": 0.8,
        "stroke-dasharray": c.land ? "0" : "2 1.2",
      }),
    );
  }
  const e = state.expedition;
  const target = e && rules.world.cities.find((c) => c.id === e.city);
  if (e && target) {
    root.append(
      svg("line", {
        x1: home.x,
        y1: home.y,
        x2: target.x,
        y2: target.y,
        stroke: "#e04a2a",
        "stroke-width": 0.9,
        "stroke-dasharray": "1.5 1",
      }),
    );
  }
  for (const c of rules.world.cities) {
    const g = svg("g", { class: "world-city", tabindex: 0 });
    const active = selected === c.id;
    g.append(
      svg("circle", {
        cx: c.x,
        cy: c.y,
        r: active ? 3.2 : 2.4,
        fill: ATTITUDE_COLOR[c.attitude],
        stroke: active ? "#ffffff" : "#1a1a1a",
        "stroke-width": 0.6,
      }),
    );
    const label = svg("text", {
      x: c.x,
      y: c.y - 3.6,
      "text-anchor": "middle",
      "font-size": 3.4,
      fill: "#ffffff",
      stroke: "#1a1a1a",
      "stroke-width": 0.5,
      "paint-order": "stroke",
    });
    label.textContent =
      (state.world.vassals?.includes(c.id) ? "👑 " : "") + i18n.t(`city.${c.id}.name`);
    g.append(label);
    const pick = (): void => {
      selected = c.id;
      a.onRefresh();
    };
    g.addEventListener("click", pick);
    g.addEventListener("keydown", (e) => {
      if (e.key === "Enter") pick();
    });
    root.append(g);
  }
  root.append(
    svg("circle", {
      cx: home.x,
      cy: home.y,
      r: 2.8,
      fill: "#f0c040",
      stroke: "#1a1a1a",
      "stroke-width": 0.6,
    }),
  );
  const homeLabel = svg("text", {
    x: home.x,
    y: home.y - 4,
    "text-anchor": "middle",
    "font-size": 3.4,
    fill: "#fff4c0",
    stroke: "#1a1a1a",
    "stroke-width": 0.5,
    "paint-order": "stroke",
  });
  homeLabel.textContent = i18n.t("world.home");
  root.append(homeLabel);
  return root;
}

function offers(
  state: GameState,
  rules: Rules,
  c: WorldCityRule,
  side: "buys" | "sells",
  i18n: Translator,
): string {
  const parts = RESOURCES.flatMap((r) => {
    const o = c[side][r];
    if (!o) return [];
    const left = Math.max(0, o.perYear - (state.world.traded[`${c.id}:${r}`] ?? 0));
    // Prix réellement payé (cours du moment ; le niveau de difficulté est déjà compris).
    const now = tradePrice(state, c.id, r, o.price);
    const price = side === "buys" ? salePrice(rules, state.city.difficulty, now) : now;
    const shift = state.world.prices?.[`${c.id}:${r}`] ?? 0;
    const trend = shift >= 5 ? " ↗" : shift <= -5 ? " ↘" : "";
    return [
      `${RESOURCE_ICONS[r] ?? ""} ${i18n.t(`resource.${r}`)} ${price} ${GOLD}${trend} (${i18n.t("world.left", { left, max: o.perYear })})`,
    ];
  });
  return parts.length > 0 ? parts.join(" · ") : "—";
}

/** Relation (0–100), statut et bouton de cadeau. */
function relationNodes(
  state: GameState,
  rules: Rules,
  c: WorldCityRule,
  i18n: Translator,
  a: WorldActions,
): Node[] {
  const d = rules.world.diplomacy;
  if (!d) return [];
  const value = state.world.relations[c.id] ?? 50;
  const status =
    c.attitude === "rival"
      ? value >= d.peaceRelation
        ? "peace"
        : "hostile"
      : value >= d.allyRelation
        ? "ally"
        : value >= d.minRouteRelation
          ? "fair"
          : "cold";
  const bar = el("progress", { max: 100, value, class: "relation-bar" });
  const gift = el("button", {}, `🎁 ${i18n.t("world.gift", { gold: d.giftGold })}`);
  gift.disabled = state.city.treasury < d.giftGold;
  gift.addEventListener("click", () => a.onGift(c.id));
  const hint =
    c.attitude === "rival"
      ? i18n.t("world.rivalHint", { peace: d.peaceRelation })
      : i18n.t("world.allyHint", { ally: d.allyRelation, defense: d.allyDefense });
  return [
    el(
      "p",
      { class: status === "ally" || status === "peace" ? "good" : status === "fair" ? "" : "warn" },
      `🤝 ${i18n.t("world.relation", { value })} — ${i18n.t(`world.status.${status}`)} `,
      bar,
    ),
    el("p", { class: "muted" }, hint),
    gift,
  ];
}

/** Demande en cours d'une cité, avec le bouton de livraison. */
function requestNodes(state: GameState, rules: Rules, i18n: Translator, a: WorldActions): Node[] {
  const call = state.world.callForHelp;
  const banner = call
    ? [
        el(
          "p",
          { class: "warn" },
          `🆘 ${i18n.t("world.help.banner", {
            city: i18n.t(`city.${call.city}.name`),
            strength: call.strength,
            days: Math.max(0, Math.ceil((call.deadline - state.tick) / rules.time.ticksPerDay)),
          })}`,
        ),
      ]
    : [];
  const req = state.world.request;
  if (!req) return banner;
  const days = Math.max(0, Math.ceil((req.deadline - state.tick) / rules.time.ticksPerDay));
  const have = state.city.stock[req.resource];
  const send = el(
    "button",
    { class: "primary" },
    `📦 ${i18n.t("world.fulfill", { amount: req.amount, resource: i18n.t(`resource.${req.resource}`) })}`,
  );
  send.disabled = have < req.amount;
  send.addEventListener("click", () => a.onFulfill());
  return [
    ...banner,
    el(
      "p",
      { class: "warn" },
      `📜 ${i18n.t("world.request", {
        city: i18n.t(`city.${req.city}.name`),
        amount: req.amount,
        resource: i18n.t(`resource.${req.resource}`),
        days,
        have,
      })}`,
    ),
    send,
  ];
}

/** Armée envoyée à l'étranger : état en cours, ou formulaire d'envoi vers la cité choisie. */
function expeditionNodes(
  state: GameState,
  rules: Rules,
  c: WorldCityRule,
  i18n: Translator,
  a: WorldActions,
): Node[] {
  const army = rules.army;
  const exp = army?.expedition;
  if (!army || !exp) return [];
  const name = i18n.t(`city.${c.id}.name`);
  const nodes: Node[] = [el("h3", {}, `⚔️ ${i18n.t("world.expedition.title")}`)];
  if (state.world.vassals?.includes(c.id)) {
    nodes.push(
      el("p", { class: "good" }, `👑 ${i18n.t("world.expedition.vassal", { city: name })}`),
    );
    return nodes;
  }
  const e = state.expedition;
  if (e) {
    const tpd = rules.time.ticksPerDay;
    const key = e.won === undefined ? "goingTo" : "returning";
    const days = Math.max(
      0,
      Math.ceil(((e.won === undefined ? e.arrives : e.returns) - state.tick) / tpd),
    );
    nodes.push(
      el(
        "p",
        { class: "warn" },
        i18n.t(`world.expedition.${key}`, {
          city: i18n.t(`city.${e.city}.name`),
          huscarls: e.huscarls,
          drakkars: e.drakkars,
          days,
        }),
      ),
    );
    return nodes;
  }
  const call = state.world.callForHelp?.city === c.id ? state.world.callForHelp : null;
  if (call) {
    const days = Math.max(0, Math.ceil((call.deadline - state.tick) / rules.time.ticksPerDay));
    nodes.push(
      el(
        "p",
        { class: "warn" },
        `🆘 ${i18n.t("world.help.hint", { city: name, strength: call.strength, days })}`,
      ),
    );
  }
  const garrison = call ? call.strength : cityGarrison(rules, c.id);
  const maxDrakkars = state.drakkars;
  const maxHuscarls = Math.min(state.huscarls, maxDrakkars * exp.huscarlsPerDrakkar);
  nodes.push(
    el(
      "p",
      { class: "muted" },
      i18n.t("world.expedition.hint", {
        garrison,
        days: expeditionDays(rules, c.id),
        perShip: exp.huscarlsPerDrakkar,
      }),
    ),
  );
  if (maxHuscarls < 1) {
    nodes.push(el("p", { class: "warn" }, i18n.t("world.expedition.noArmy")));
    return nodes;
  }
  const h = el("input", { type: "number", min: 1, max: maxHuscarls, value: maxHuscarls });
  const d = el("input", { type: "number", min: 1, max: maxDrakkars, value: maxDrakkars });
  const power = el("span", { class: "muted" });
  const update = (): void => {
    const p = Number(h.value) * army.huscarlPower + Number(d.value) * army.drakkarPower;
    power.textContent = ` ${i18n.t("world.expedition.power", { power: p, garrison })}`;
  };
  h.addEventListener("input", update);
  d.addEventListener("input", update);
  update();
  const send = el(
    "button",
    { class: "primary" },
    `⛵ ${i18n.t(call ? "world.help.send" : "world.expedition.send", { city: name })}`,
  );
  send.addEventListener("click", () => a.onExpedition(c.id, Number(h.value), Number(d.value)));
  nodes.push(
    el(
      "p",
      {},
      `🛡️ ${i18n.t("world.expedition.huscarls")} `,
      h,
      ` ⛵ ${i18n.t("world.expedition.drakkars")} `,
      d,
      power,
    ),
    send,
  );
  return nodes;
}

function cityCard(state: GameState, rules: Rules, i18n: Translator, a: WorldActions): Node[] {
  const c = rules.world.cities.find((x) => x.id === selected);
  if (!c) return [el("p", { class: "muted" }, i18n.t("world.pick"))];
  const open = state.world.routes.includes(c.id);
  const nodes: Node[] = [
    el("h3", {}, `${i18n.t(`city.${c.id}.name`)} — ${i18n.t(`world.attitude.${c.attitude}`)}`),
    el("p", { class: "muted" }, i18n.t(`city.${c.id}.desc`)),
    ...relationNodes(state, rules, c, i18n, a),
  ];
  if (c.attitude === "rival" || c.routeCost <= 0) {
    nodes.push(el("p", { class: "warn" }, i18n.t("world.noTrade")));
    return [...nodes, ...expeditionNodes(state, rules, c, i18n, a)];
  }
  nodes.push(
    el(
      "p",
      { class: "muted" },
      c.land ? `🐴 ${i18n.t("world.byLand")}` : `⛵ ${i18n.t("world.bySea")}`,
    ),
    el("p", {}, `📥 ${i18n.t("world.buys")} : ${offers(state, rules, c, "buys", i18n)}`),
    el("p", {}, `📤 ${i18n.t("world.sells")} : ${offers(state, rules, c, "sells", i18n)}`),
  );
  if (open) {
    nodes.push(el("p", { class: "good" }, `⛵ ${i18n.t("world.routeOpen")}`));
  } else {
    const b = el(
      "button",
      { class: "primary" },
      `⛵ ${i18n.t("world.openRoute", { cost: c.routeCost })}`,
    );
    const minRelation = rules.world.diplomacy?.minRouteRelation ?? 0;
    const tooLow = (state.world.relations[c.id] ?? 50) < minRelation;
    b.disabled = state.city.treasury < c.routeCost || tooLow;
    if (tooLow)
      nodes.push(el("p", { class: "warn" }, i18n.t("world.relationTooLow", { min: minRelation })));
    b.addEventListener("click", () => a.onOpenRoute(c.id));
    nodes.push(b);
  }
  nodes.push(...expeditionNodes(state, rules, c, i18n, a));
  return nodes;
}

/** Meilleur prix proposé par les routes ouvertes, pour vendre ou acheter. */
function bestPrice(state: GameState, rules: Rules, r: Resource, side: "buys" | "sells"): string {
  const prices = rules.world.cities
    .filter((c) => state.world.routes.includes(c.id))
    .flatMap((c) => {
      const o = c[side][r];
      if (!o) return [];
      const now = tradePrice(state, c.id, r, o.price);
      return [side === "buys" ? salePrice(rules, state.city.difficulty, now) : now];
    });
  if (prices.length === 0) return "—";
  return `${side === "buys" ? Math.max(...prices) : Math.min(...prices)} ${GOLD}`;
}

function ordersTable(state: GameState, rules: Rules, i18n: Translator, a: WorldActions): Node {
  const rows = RESOURCES.map((r) => {
    const order = state.world.orders[r];
    const mode = el("select", { "aria-label": i18n.t("world.mode") });
    for (const m of ["none", "sell", "buy"] as const) {
      mode.append(el("option", { value: m }, i18n.t(`world.order.${m}`)));
    }
    mode.value = order?.mode ?? "none";
    const keep = el("input", {
      type: "number",
      min: 0,
      step: 50,
      value: order?.keep ?? 200,
      "aria-label": i18n.t("world.keep"),
      class: "keep-input",
    });
    const send = (): void =>
      a.onTradeOrder(
        r,
        mode.value as "none" | "sell" | "buy",
        Math.max(0, Number(keep.value) || 0),
      );
    mode.addEventListener("change", send);
    keep.addEventListener("change", send);
    return el(
      "tr",
      {},
      el("td", {}, `${RESOURCE_ICONS[r] ?? ""} ${i18n.t(`resource.${r}`)}`),
      el("td", {}, String(state.city.stock[r])),
      el("td", {}, mode),
      el("td", {}, keep),
      el("td", {}, bestPrice(state, rules, r, "buys")),
      el("td", {}, bestPrice(state, rules, r, "sells")),
    );
  });
  return el(
    "table",
    { class: "advisor-table" },
    el(
      "thead",
      {},
      el(
        "tr",
        {},
        ...[
          i18n.t("world.resource"),
          i18n.t("world.stock"),
          i18n.t("world.mode"),
          i18n.t("world.keep"),
          i18n.t("world.sellPrice"),
          i18n.t("world.buyPrice"),
        ].map((h) => el("th", {}, h)),
      ),
    ),
    el("tbody", {}, ...rows),
  );
}

export function worldPanel(
  state: GameState,
  rules: Rules,
  i18n: Translator,
  a: WorldActions,
): Node[] {
  const hasPost = state.buildings.some((b) => rules.buildings.find((r) => r.id === b.type)?.trade);
  return [
    el("p", { class: "muted" }, i18n.t("world.hint")),
    ...(hasPost ? [] : [el("p", { class: "warn" }, i18n.t("world.noPost"))]),
    ...requestNodes(state, rules, i18n, a),
    map(state, rules, i18n, a),
    ...cityCard(state, rules, i18n, a),
    el("h3", {}, i18n.t("world.ordersTitle")),
    el("p", { class: "muted" }, i18n.t("world.ordersHint")),
    ordersTable(state, rules, i18n, a),
  ];
}
