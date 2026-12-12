/**
 * Panneau de droite, à la manière de Zeus : mini-carte, outils et catégories
 * de construction en icônes, liste des bâtiments de la catégorie choisie,
 * vues thématiques et conseillers.
 *
 * Sur téléphone, le panneau devient une colonne d'icônes ; la liste choisie
 * (bâtiments, vues, conseillers, carte) s'ouvre en volet à côté.
 */

import { RESOURCES, buildingCost } from "@odin/core";
import type { BuildingCategory, BuildingRule, GameState, Rules } from "@odin/core";
import type { Translator } from "@odin/i18n";
import { sameTool } from "../input/tools";
import type { Tool } from "../input/tools";
import { VIEW_MODES } from "../render/viewModes";
import type { ViewMode } from "../render/viewModes";
import { el } from "./dom";
import { BUILDING_ICONS, CATEGORY_ICONS, GOLD, RESOURCE_ICONS } from "./icons";
import type { Minimap } from "./Minimap";

const CATEGORY_ORDER: BuildingCategory[] = [
  "road",
  "housing",
  "food",
  "industry",
  "storage",
  "service",
  "culture",
  "religion",
  "decor",
  "civic",
  "defense",
];

export const VIEW_ICONS: Record<ViewMode, string> = {
  normal: "🏘️",
  housing: "🏠",
  appeal: "🌳",
  food: "🌾",
  water: "💧",
  market: "🧺",
  health: "🌿",
  faith: "ᛟ",
  leisure: "🍺",
  security: "🛡️",
  goods: "🧶",
  bath: "♨️",
  culture: "📜",
  workers: "🛠️",
  tax: "💰",
  fire: "🔥",
  collapse: "🏚️",
};

export const ADVISORS = [
  ["overview", "📜"],
  ["population", "👥"],
  ["labour", "🛠️"],
  ["storage", "📦"],
  ["finance", "⛁"],
  ["army", "⚔️"],
  ["world", "🌍"],
  ["gods", "ᛟ"],
  ["objectives", "🎯"],
] as const;
export type AdvisorId = (typeof ADVISORS)[number][0];

type Drawer =
  { kind: "build"; category: BuildingCategory } | { kind: "views" | "advisors" | "map" };

export interface SidePanelActions {
  onTool(tool: Tool): void;
  onView(mode: ViewMode): void;
  onAdvisor(id: AdvisorId): void;
}

export class SidePanel {
  private i18n: Translator | null = null;
  private rules: Rules | null = null;
  /** Difficulté de la partie : les prix affichés en dépendent. */
  private difficulty: string | null = null;
  private tool: Tool = { kind: "inspect" };
  private view: ViewMode = "normal";
  private drawer: Drawer = { kind: "build", category: "road" };
  /** Téléphone : le volet est-il ouvert ? (Sur grand écran, toujours affiché.) */
  private open = false;
  private toolButtons: Array<{ tool: Tool; node: HTMLButtonElement }> = [];
  private affordNodes: Array<{ rule: BuildingRule; node: HTMLButtonElement }> = [];

  constructor(
    private readonly host: HTMLElement,
    private readonly minimap: Minimap,
    private readonly actions: SidePanelActions,
  ) {}

  build(i18n: Translator, rules: Rules, tool: Tool, view: ViewMode): void {
    this.i18n = i18n;
    this.rules = rules;
    this.tool = tool;
    this.view = view;
    this.render();
  }

  setTool(tool: Tool): void {
    this.tool = tool;
    for (const b of this.toolButtons) b.node.classList.toggle("active", sameTool(b.tool, tool));
  }

  setView(view: ViewMode): void {
    this.view = view;
    this.render();
  }

  /** Ferme le volet (téléphone), par exemple après le choix d'un bâtiment. */
  closeDrawer(): void {
    if (!this.open) return;
    this.open = false;
    this.host.classList.remove("drawer-open");
  }

  /** Grise les bâtiments trop chers (appelé régulièrement). */
  update(state: GameState): void {
    if (state.city.difficulty !== this.difficulty) {
      this.difficulty = state.city.difficulty;
      this.render();
    }
    const rules = this.rules;
    if (!rules) return;
    for (const { rule, node } of this.affordNodes) {
      const cost = buildingCost(rules, rule, state.city.difficulty);
      const materials = RESOURCES.every(
        (r) => (rule.materials?.[r] ?? 0) <= (state.city.stock[r] ?? 0),
      );
      node.classList.toggle("unaffordable", state.city.treasury < cost || !materials);
    }
  }

  private toggleDrawer(drawer: Drawer): void {
    const same =
      this.drawer.kind === drawer.kind &&
      (drawer.kind !== "build" ||
        (this.drawer.kind === "build" && this.drawer.category === drawer.category));
    this.drawer = drawer;
    this.open = same ? !this.open : true;
    this.render();
  }

  private render(): void {
    const { i18n, rules } = this;
    if (!i18n || !rules) return;
    this.toolButtons = [];
    this.affordNodes = [];
    this.host.classList.toggle("drawer-open", this.open);

    const rail = el("div", { class: "rail" });
    const iconButton = (
      icon: string,
      label: string,
      action: () => void,
      current = false,
    ): HTMLButtonElement => {
      const b = el(
        "button",
        { class: current ? "icon-btn current" : "icon-btn", title: label, "aria-label": label },
        icon,
      );
      b.addEventListener("click", action);
      return b;
    };
    const toolButton = (tool: Tool, icon: string, label: string): HTMLButtonElement => {
      const b = iconButton(icon, label, () => {
        this.closeDrawer();
        this.actions.onTool(tool);
      });
      this.toolButtons.push({ tool, node: b });
      return b;
    };

    rail.append(
      toolButton({ kind: "inspect" }, "🔍", i18n.t("tool.inspect")),
      toolButton({ kind: "demolish" }, "⛏️", i18n.t("tool.demolish")),
      toolButton({ kind: "roadblock" }, "🚧", i18n.t("tool.roadblock")),
      toolButton({ kind: "squad" }, "🛡️", i18n.t("tool.squad")),
    );
    for (const category of CATEGORY_ORDER) {
      if (!rules.buildings.some((b) => b.category === category)) continue;
      rail.append(
        iconButton(
          CATEGORY_ICONS[category],
          i18n.t(`category.${category}`),
          () => this.toggleDrawer({ kind: "build", category }),
          this.drawer.kind === "build" && this.drawer.category === category,
        ),
      );
    }
    rail.append(
      iconButton(
        VIEW_ICONS[this.view],
        i18n.t("side.views"),
        () => this.toggleDrawer({ kind: "views" }),
        this.drawer.kind === "views" || this.view !== "normal",
      ),
      iconButton(
        "📜",
        i18n.t("side.advisors"),
        () => this.toggleDrawer({ kind: "advisors" }),
        this.drawer.kind === "advisors",
      ),
      iconButton(
        "🗺️",
        i18n.t("side.map"),
        () => this.toggleDrawer({ kind: "map" }),
        this.drawer.kind === "map",
      ),
    );

    const drawer = el("div", { class: "drawer" });
    drawer.append(el("h4", {}, this.drawerTitle(i18n)));
    if (this.drawer.kind === "build") {
      const category = this.drawer.category;
      const list = el("div", { class: "list" });
      for (const b of rules.buildings.filter((r) => r.category === category)) {
        list.append(this.buildingButton(b, i18n));
      }
      drawer.append(list);
    } else if (this.drawer.kind === "views") {
      const list = el("div", { class: "list" });
      for (const mode of VIEW_MODES) {
        const b = el(
          "button",
          { class: mode === this.view ? "row-btn active" : "row-btn" },
          el("span", { class: "icon" }, VIEW_ICONS[mode]),
          el("span", { class: "label" }, i18n.t(`view.${mode}`)),
        );
        b.addEventListener("click", () => {
          this.closeDrawer();
          this.actions.onView(mode);
        });
        list.append(b);
      }
      drawer.append(list);
    } else if (this.drawer.kind === "advisors") {
      const list = el("div", { class: "list" });
      for (const [id, icon] of ADVISORS) {
        const b = el(
          "button",
          { class: "row-btn" },
          el("span", { class: "icon" }, icon),
          el("span", { class: "label" }, i18n.t(`advisor.${id}.title`)),
        );
        b.addEventListener("click", () => {
          this.closeDrawer();
          this.actions.onAdvisor(id);
        });
        list.append(b);
      }
      drawer.append(list);
    } else {
      drawer.append(this.minimap.canvas);
    }

    // Grand écran : la mini-carte reste en tête du panneau.
    const top = el("div", { class: "map-slot" });
    if (this.drawer.kind !== "map") top.append(this.minimap.canvas);

    this.host.replaceChildren(top, rail, drawer);
    this.setTool(this.tool);
  }

  private drawerTitle(i18n: Translator): string {
    switch (this.drawer.kind) {
      case "build":
        return i18n.t(`category.${this.drawer.category}`);
      case "views":
        return i18n.t("side.views");
      case "advisors":
        return i18n.t("side.advisors");
      default:
        return i18n.t("side.map");
    }
  }

  private buildingButton(b: BuildingRule, i18n: Translator): HTMLButtonElement {
    const rules = this.rules;
    const cost = rules && this.difficulty ? buildingCost(rules, b, this.difficulty) : b.cost;
    const costs = [`${cost} ${GOLD}`];
    for (const r of RESOURCES) {
      const amount = b.materials?.[r];
      if (amount) costs.push(`${amount} ${RESOURCE_ICONS[r]}`);
    }
    const tool: Tool = { kind: "build", building: b.id };
    const node = el(
      "button",
      {
        class: "row-btn",
        title: `${i18n.t(`building.${b.id}.name`)} — ${i18n.t(`building.${b.id}.desc`)}`,
      },
      el("span", { class: "icon" }, BUILDING_ICONS[b.id] ?? "🏗️"),
      el("span", { class: "label" }, i18n.t(`building.${b.id}.name`)),
      el("span", { class: "cost" }, costs.join(" · ")),
    );
    node.addEventListener("click", () => {
      this.closeDrawer();
      this.actions.onTool(tool);
    });
    this.toolButtons.push({ tool, node });
    this.affordNodes.push({ rule: b, node });
    return node;
  }
}
