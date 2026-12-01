/**
 * Chef d'orchestre du client : relie session, rendu, saisie et interface.
 * Aucune règle de jeu ici — elles sont toutes dans @odin/core et @odin/data.
 */

import { buildingAt, canPlace, createGame, getBuildingRule } from "@odin/core";
import type { Building, GameState, Rules } from "@odin/core";
import { createTranslator, detectLocale } from "@odin/i18n";
import type { Locale, Translator } from "@odin/i18n";
import { INSPECT } from "./input/tools";
import type { Tool } from "./input/tools";
import { PointerController } from "./input/PointerController";
import { FixedLoop } from "./loop/FixedLoop";
import type { Vec } from "./render/iso";
import { WorldRenderer } from "./render/WorldRenderer";
import type { Preview } from "./render/WorldRenderer";
import { GameSession } from "./session/GameSession";
import { LocalCommandSource } from "./session/LocalCommandSource";
import { SaveStore } from "./storage/SaveStore";
import { describeEvent } from "./ui/describeEvent";
import { byId } from "./ui/dom";
import { Hud } from "./ui/Hud";
import { InfoPanel } from "./ui/InfoPanel";
import { MessageLog } from "./ui/MessageLog";
import { Toolbar } from "./ui/Toolbar";

const HUD_REFRESH_MS = 250;

export class App {
  private i18n: Translator;
  private session: GameSession;
  private readonly renderer = new WorldRenderer();
  private readonly loop: FixedLoop;
  private readonly hud: Hud;
  private readonly toolbar: Toolbar;
  private readonly info: InfoPanel;
  private readonly messages = new MessageLog(byId("messages"));
  private tool: Tool = INSPECT;
  private hover: Vec | null = null;
  private selectedId: number | null = null;
  private lastHudRefresh = 0;

  constructor(private readonly rules: Rules) {
    const locale: Locale = SaveStore.loadLocale() ?? detectLocale(navigator.languages);
    this.i18n = createTranslator(locale);
    this.session = this.createSession(SaveStore.load() ?? this.newState());
    this.loop = new FixedLoop(
      () => this.session.advance(),
      () => this.frame(),
    );
    this.hud = new Hud(byId("hud"), {
      onTax: (setting) => this.session.issue({ type: "setTax", setting }),
      onSpeed: (speed) => this.setSpeed(speed),
      onSave: () => this.save(),
      onLoad: () => this.load(),
      onNewGame: () => this.newGame(),
      onLocale: (l) => this.setLocale(l),
    });
    this.toolbar = new Toolbar(byId("toolbar"), (tool) => this.selectTool(tool));
    this.info = new InfoPanel(byId("info"), () => this.select(null));
  }

  async start(): Promise<void> {
    await this.renderer.init(byId("viewport"));
    new PointerController(this.renderer, {
      onHover: (tile) => (this.hover = tile),
      onTap: (tile) => this.useTool(tile, false),
      onPaint: (tile) => this.useTool(tile, true),
      isPaintTool: () =>
        this.tool.kind === "build" && this.tool.building === this.rules.roadBuildingId,
    });
    this.buildUi();
    this.renderer.centerOn(this.rules.map.width / 2, this.rules.map.height / 2);
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") this.selectTool(INSPECT);
      if (e.key === " ") this.setSpeed(this.loop.speed === 0 ? 1 : 0);
    });
    this.loop.start();
  }

  // --- Session -------------------------------------------------------------

  private newState(): GameState {
    return createGame(this.rules, { seed: Math.floor(Math.random() * 2 ** 31) });
  }

  private createSession(state: GameState): GameSession {
    const session = new GameSession(this.rules, state, new LocalCommandSource());
    session.subscribe({
      onEvents: (events) => {
        for (const e of events) {
          const message = describeEvent(e, this.rules, this.i18n);
          if (message) this.messages.push(message.text, message.tone);
        }
      },
      onCommandRejected: (error) => this.messages.push(this.i18n.t(`error.${error}`), "bad"),
    });
    return session;
  }

  private save(): void {
    SaveStore.save(this.session.state);
    this.messages.push(this.i18n.t("hud.saved"), "good");
  }

  private load(): void {
    const state = SaveStore.load();
    if (!state) return this.messages.push(this.i18n.t("hud.noSave"), "bad");
    this.session.replaceState(state);
    this.select(null);
    this.messages.push(this.i18n.t("hud.loaded"), "good");
  }

  private newGame(): void {
    this.session.replaceState(this.newState());
    this.select(null);
    this.renderer.centerOn(this.rules.map.width / 2, this.rules.map.height / 2);
  }

  // --- Outils --------------------------------------------------------------

  private selectTool(tool: Tool): void {
    this.tool = tool;
    this.toolbar.setActive(tool);
  }

  /** `painting` : tracé continu, on ignore en silence les cases impossibles (sauf manque d'argent). */
  private useTool(tile: Vec, painting: boolean): void {
    const state = this.session.state;
    switch (this.tool.kind) {
      case "inspect":
        this.select(buildingAt(state, tile.x, tile.y) ?? null);
        break;
      case "demolish":
        if (buildingAt(state, tile.x, tile.y))
          this.session.issue({ type: "demolish", x: tile.x, y: tile.y });
        break;
      case "build": {
        const origin = this.buildOrigin(tile, this.tool.building);
        const check = canPlace(state, this.rules, this.tool.building, origin.x, origin.y);
        if (!check.ok) {
          if (painting && check.error !== "notEnoughMoney") return;
          return this.messages.push(this.i18n.t(`error.${check.error}`), "bad");
        }
        this.session.issue({
          type: "build",
          building: this.tool.building,
          x: origin.x,
          y: origin.y,
        });
        break;
      }
    }
  }

  /** Le curseur désigne le centre du bâtiment, pas son coin. */
  private buildOrigin(tile: Vec, building: string): Vec {
    const offset = Math.floor((getBuildingRule(this.rules, building).size - 1) / 2);
    return { x: tile.x - offset, y: tile.y - offset };
  }

  private select(building: Building | null): void {
    this.selectedId = building?.id ?? null;
    if (!building) this.info.hide();
  }

  private setSpeed(speed: number): void {
    this.loop.speed = speed;
    this.hud.setSpeed(speed);
  }

  private setLocale(locale: Locale): void {
    this.i18n = createTranslator(locale);
    SaveStore.saveLocale(locale);
    document.documentElement.lang = locale;
    this.buildUi();
  }

  private buildUi(): void {
    document.title = this.i18n.t("app.title");
    this.hud.build(this.i18n, this.rules, this.loop.speed);
    this.toolbar.build(this.i18n, this.rules, this.tool);
    this.lastHudRefresh = 0;
  }

  // --- Image ---------------------------------------------------------------

  private frame(): void {
    const state = this.session.state;
    const selected =
      this.selectedId === null
        ? null
        : (state.buildings.find((b) => b.id === this.selectedId) ?? null);
    if (this.selectedId !== null && !selected) this.select(null);

    this.renderer.render(state, this.rules, this.preview(), selected);

    const now = performance.now();
    if (now - this.lastHudRefresh > HUD_REFRESH_MS) {
      this.lastHudRefresh = now;
      this.hud.update(state, this.rules, this.i18n);
      if (selected) this.info.show(selected, this.rules, this.i18n);
    }
  }

  private preview(): Preview | null {
    if (!this.hover) return null;
    if (this.tool.kind === "build") {
      const size = getBuildingRule(this.rules, this.tool.building).size;
      const origin = this.buildOrigin(this.hover, this.tool.building);
      const valid = canPlace(
        this.session.state,
        this.rules,
        this.tool.building,
        origin.x,
        origin.y,
      ).ok;
      return { ...origin, size, valid };
    }
    if (this.tool.kind === "demolish") {
      const target = buildingAt(this.session.state, this.hover.x, this.hover.y);
      return target ? { x: target.x, y: target.y, size: target.size, valid: false } : null;
    }
    return null;
  }
}
