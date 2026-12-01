/** Barre d'outils : observer, démolir et un bouton par bâtiment, groupés par catégorie. */

import type { BuildingCategory, Rules } from "@odin/core";
import type { Translator } from "@odin/i18n";
import { sameTool } from "../input/tools";
import type { Tool } from "../input/tools";
import { lookFor, toCss } from "../render/palette";
import { el } from "./dom";

const CATEGORY_ORDER: BuildingCategory[] = ["road", "housing", "food", "service", "civic"];

export class Toolbar {
  private buttons: Array<{ tool: Tool; node: HTMLButtonElement }> = [];

  constructor(
    private readonly host: HTMLElement,
    private readonly onSelect: (tool: Tool) => void,
  ) {}

  build(i18n: Translator, rules: Rules, active: Tool): void {
    this.host.replaceChildren();
    this.buttons = [];

    const general = el("div", { class: "group" });
    general.append(this.button({ kind: "inspect" }, "🔍 " + i18n.t("tool.inspect")));
    general.append(this.button({ kind: "demolish" }, "⛏ " + i18n.t("tool.demolish")));
    this.host.append(general);

    for (const category of CATEGORY_ORDER) {
      const items = rules.buildings.filter((b) => b.category === category);
      if (items.length === 0) continue;
      const group = el(
        "div",
        { class: "group" },
        el("span", { class: "group-label" }, i18n.t(`category.${category}`)),
      );
      for (const b of items) {
        const look = lookFor(b.id, 0, rules.houseBuildingId);
        const node = this.button(
          { kind: "build", building: b.id },
          el("span", { class: "swatch", style: `background:${toCss(look.color)}` }),
          i18n.t(`building.${b.id}.name`),
          el("span", { class: "cost" }, `${b.cost} ⛁`),
        );
        node.title = i18n.t(`building.${b.id}.desc`);
        group.append(node);
      }
      this.host.append(group);
    }
    this.setActive(active);
  }

  setActive(tool: Tool): void {
    for (const b of this.buttons) b.node.classList.toggle("active", sameTool(b.tool, tool));
  }

  private button(tool: Tool, ...content: Array<Node | string>): HTMLButtonElement {
    const node = el("button", {}, ...content);
    node.addEventListener("click", () => this.onSelect(tool));
    this.buttons.push({ tool, node });
    return node;
  }
}
