/**
 * Barre d'outils en deux étages : onglets de catégories, puis les bâtiments de
 * la catégorie choisie (compact sur téléphone). Chaque bouton affiche son coût
 * en or et en matériaux.
 */

import { RESOURCES } from "@odin/core";
import type { BuildingCategory, BuildingRule, Rules } from "@odin/core";
import type { Translator } from "@odin/i18n";
import { sameTool } from "../input/tools";
import type { Tool } from "../input/tools";
import { el } from "./dom";
import { BUILDING_ICONS, CATEGORY_ICONS, GOLD, RESOURCE_ICONS } from "./icons";

const CATEGORY_ORDER: BuildingCategory[] = [
  "road",
  "housing",
  "food",
  "industry",
  "storage",
  "service",
  "religion",
  "civic",
];

export class Toolbar {
  private buttons: Array<{ tool: Tool; node: HTMLButtonElement }> = [];
  private category: BuildingCategory = "road";
  private i18n: Translator | null = null;
  private rules: Rules | null = null;
  private active: Tool = { kind: "inspect" };

  constructor(
    private readonly host: HTMLElement,
    private readonly onSelect: (tool: Tool) => void,
  ) {}

  build(i18n: Translator, rules: Rules, active: Tool): void {
    this.i18n = i18n;
    this.rules = rules;
    this.active = active;
    if (active.kind === "build") {
      this.category =
        rules.buildings.find((b) => b.id === active.building)?.category ?? this.category;
    }
    this.render();
  }

  setActive(tool: Tool): void {
    this.active = tool;
    for (const b of this.buttons) b.node.classList.toggle("active", sameTool(b.tool, tool));
  }

  private render(): void {
    const { i18n, rules } = this;
    if (!i18n || !rules) return;
    this.host.replaceChildren();
    this.buttons = [];

    const tabs = el("div", { class: "tabs", role: "tablist" });
    tabs.append(this.toolButton({ kind: "inspect" }, "🔍", i18n.t("tool.inspect"), "tab"));
    tabs.append(this.toolButton({ kind: "demolish" }, "⛏️", i18n.t("tool.demolish"), "tab"));
    for (const category of CATEGORY_ORDER) {
      if (!rules.buildings.some((b) => b.category === category)) continue;
      const tab = el(
        "button",
        {
          class: category === this.category ? "tab current" : "tab",
          role: "tab",
          title: i18n.t(`category.${category}`),
        },
        el("span", { class: "icon" }, CATEGORY_ICONS[category]),
        el("span", { class: "label" }, i18n.t(`category.${category}`)),
      );
      tab.addEventListener("click", () => {
        this.category = category;
        this.render();
      });
      tabs.append(tab);
    }

    const items = el("div", { class: "items" });
    for (const b of rules.buildings.filter((r) => r.category === this.category)) {
      items.append(this.buildingButton(b, i18n));
    }
    this.host.append(tabs, items);
    this.setActive(this.active);
  }

  private buildingButton(b: BuildingRule, i18n: Translator): HTMLButtonElement {
    const costs = [`${b.cost}${GOLD}`];
    for (const r of RESOURCES) {
      const amount = b.materials?.[r];
      if (amount) costs.push(`${amount}${RESOURCE_ICONS[r]}`);
    }
    const node = this.toolButton(
      { kind: "build", building: b.id },
      BUILDING_ICONS[b.id] ?? "🏗️",
      i18n.t(`building.${b.id}.name`),
      "item",
      costs.join(" "),
    );
    node.title = `${i18n.t(`building.${b.id}.name`)} — ${i18n.t(`building.${b.id}.desc`)}`;
    return node;
  }

  private toolButton(
    tool: Tool,
    icon: string,
    label: string,
    cls: string,
    cost?: string,
  ): HTMLButtonElement {
    const node = el(
      "button",
      { class: cls, title: label },
      el("span", { class: "icon" }, icon),
      el("span", { class: "label" }, label),
      ...(cost ? [el("span", { class: "cost" }, cost)] : []),
    );
    node.addEventListener("click", () => this.onSelect(tool));
    this.buttons.push({ tool, node });
    return node;
  }
}
