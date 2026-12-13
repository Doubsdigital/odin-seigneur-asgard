/**
 * Chef d'orchestre du client : relie session, rendu, saisie et interface.
 * Aucune règle de jeu ici — elles sont toutes dans @odin/core et @odin/data.
 */

import {
  buildingAt,
  canPlace,
  createGame,
  findDifficulty,
  getBuildingRule,
  ruinAt,
  validateCommand,
  MAP_KINDS,
} from "@odin/core";
import type { Building, GameEvent, GameState, Rules, MapKind } from "@odin/core";
import { createTranslator, detectLocale } from "@odin/i18n";
import type { Locale, Translator } from "@odin/i18n";
import { INSPECT } from "./input/tools";
import type { Tool } from "./input/tools";
import { PointerController } from "./input/PointerController";
import { DEFAULT_SPEED, FixedLoop } from "./loop/FixedLoop";
import type { Vec } from "./render/iso";
import { GameAudio } from "./audio/Audio";
import { AdvisorVoice } from "./audio/Voice";
import { WorldRenderer, actionRadius } from "./render/WorldRenderer";
import type { Preview } from "./render/WorldRenderer";
import { GameSession } from "./session/GameSession";
import { LocalCommandSource } from "./session/LocalCommandSource";
import { SaveStore } from "./storage/SaveStore";
import { describeEvent } from "./ui/describeEvent";
import { byId } from "./ui/dom";
import { Hud, stepSpeed } from "./ui/Hud";
import { advisorPanel, advisorTabs } from "./ui/advisors";
import type { AdvisorActions } from "./ui/advisors";
import { Minimap } from "./ui/Minimap";
import { SidePanel } from "./ui/SidePanel";
import type { AdvisorId } from "./ui/SidePanel";
import { InfoPanel } from "./ui/InfoPanel";
import { MessageLog } from "./ui/MessageLog";
import { Modal } from "./ui/Modal";
import {
  campaignScreen,
  endScreen,
  gameMenu,
  godsPanel,
  mainMenu,
  objectivesPanel,
} from "./ui/screens";
import { Tutorial } from "./ui/Tutorial";

const HUD_REFRESH_MS = 250;
type OpenPanel = AdvisorId | null;

export class App {
  private i18n: Translator;
  private session: GameSession;
  private readonly renderer = new WorldRenderer();
  private readonly audio = new GameAudio();
  private readonly voice = new AdvisorVoice();
  private readonly loop: FixedLoop;
  private readonly hud: Hud;
  private readonly side: SidePanel;
  private readonly minimap: Minimap;
  private readonly info: InfoPanel;
  private readonly modal = new Modal(byId("modal"));
  private readonly tutorial: Tutorial;
  private readonly messages = new MessageLog(byId("messages"));
  private tool: Tool = INSPECT;
  private hover: Vec | null = null;
  private selectedId: number | null = null;
  private lastHudRefresh = 0;
  private openPanel: OpenPanel = null;
  /** Vitesse à restaurer quand une fenêtre se ferme. */
  private resumeSpeed = DEFAULT_SPEED;
  /** Faux tant que le joueur n'a pas quitté le menu principal : rien à sauvegarder. */
  private playing = false;
  /** Orientation (quarts de tour) du prochain bâtiment posé. */
  private buildRotation = 0;

  constructor(private readonly rules: Rules) {
    const locale: Locale = SaveStore.loadLocale() ?? detectLocale(navigator.languages);
    this.i18n = createTranslator(locale);
    document.documentElement.lang = locale;
    this.session = this.createSession(SaveStore.latest() ?? this.newState());
    this.loop = new FixedLoop(
      () => this.session.advance(),
      (alpha) => this.frame(alpha),
    );
    this.hud = new Hud(byId("hud"), {
      onSpeed: (speed) => this.setSpeed(speed < 0 ? this.resumeSpeed : speed),
      onMenu: () => this.showGameMenu(),
      onRotate: (step) => this.rotateMap(step),
      onRotateBuilding: () => this.rotateBuilding(),
      onToggleSound: () => this.audio.toggle(),
      onToggleVoice: () => this.voice.toggle(),
      onAdvisor: (tab) => this.showPanel(tab as AdvisorId),
    });
    this.minimap = new Minimap({
      corners: () => {
        const { width, height } = this.renderer.app.screen;
        return [
          this.renderer.screenToTile(0, 0),
          this.renderer.screenToTile(width, 0),
          this.renderer.screenToTile(width, height),
          this.renderer.screenToTile(0, height),
        ];
      },
      centerOn: (x, y) => this.renderer.centerOn(x, y),
    });
    this.side = new SidePanel(byId("side"), this.minimap, {
      onTool: (tool) => this.selectTool(tool),
      onView: (mode) => {
        this.renderer.viewMode = mode;
        this.side.setView(mode);
      },
      onAdvisor: (id) => this.showPanel(id),
    });
    this.info = new InfoPanel(
      byId("info"),
      () => this.select(null),
      (building, resource, accept, empty, fetch) => {
        this.session.issue({ type: "setStorage", building, resource, accept, empty, fetch });
      },
    );
    this.tutorial = new Tutorial(byId("tutorial"), () => SaveStore.setTutorial(false));
  }

  async start(): Promise<void> {
    await this.renderer.init(byId("viewport"));
    new PointerController(this.renderer, {
      onHover: (tile) => (this.hover = tile),
      onTap: (tile) => this.useTool(tile, false),
      onPaint: (tile) => this.useTool(tile, true),
      isPaintTool: () => {
        const t = this.tool;
        if (t.kind !== "build") return false;
        return (
          t.building === this.rules.roadBuildingId ||
          getBuildingRule(this.rules, t.building).drag === true
        );
      },
    });
    this.buildUi();
    this.centerOnCity();
    window.addEventListener("keydown", (e) => {
      if (e.target instanceof HTMLSelectElement || e.target instanceof HTMLInputElement) return;
      if (e.key === "Escape") {
        if (this.modal.isOpen) this.modal.close();
        else this.selectTool(INSPECT);
      }
      if (e.key === " ") {
        e.preventDefault();
        this.setSpeed(this.loop.speed === 0 ? this.resumeSpeed : 0);
      }
      if (e.key === "+" || e.key === "=") this.setSpeed(stepSpeed(this.loop.speed, 1));
      if (e.key === "-") this.setSpeed(stepSpeed(this.loop.speed, -1));
      if (e.key === "q" || e.key === "Q") this.rotateMap(-1);
      if (e.key === "e" || e.key === "E") this.rotateMap(1);
      if (e.key === "r" || e.key === "R") this.rotateBuilding();
    });
    window.addEventListener("beforeunload", () => this.autosave());
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) this.autosave();
    });
    this.loop.start();
    this.showMainMenu();
    if (import.meta.env.DEV) await this.devDemo();
  }

  /** Développement : `?demo=120` lance la cité de référence après 120 jours. */
  private async devDemo(): Promise<void> {
    const params = new URLSearchParams(location.search);
    // `?seed=9&map=highlands` : une carte générée vierge, pour juger le paysage.
    const seed = Number(params.get("seed"));
    if (seed) {
      const map = params.get("map");
      this.session.replaceState(
        createGame(this.rules, { seed, ...(map ? { map: map as MapKind } : {}) }),
      );
      this.playing = true;
      this.centerOnCity();
      this.modal.close();
      return;
    }
    const days = Number(params.get("demo"));
    if (!days) return;
    const { ReferenceBuilder, prepareReferenceMap } = await import("@odin/data");
    const { step } = await import("@odin/core");
    const state = createGame(this.rules, { seed: 1 });
    prepareReferenceMap(state, this.rules);
    const builder = new ReferenceBuilder();
    const perDay = this.rules.time.ticksPerDay;
    for (let t = 0; t < days * perDay; t++) {
      if (t % perDay === 0) builder.buildAffordable(state, this.rules);
      step(state, this.rules);
    }
    // `&raid=1` : une flotte de pillards débarque dans 3 jours (voir les combats) ;
    // `&raid=battle` : la mêlée elle-même.
    const raid = new URLSearchParams(location.search).get("raid");
    if (raid === "battle") {
      // Une flotte qui débarque tout de suite : la vraie bataille se joue.
      state.invasion = { strength: 120, arrives: state.tick, tribute: 100 };
      // On avance jusqu'au milieu de la mêlée.
      for (let t = 0; t < 400; t++) {
        const b = state.battle;
        if (b && (b.rounds >= 3 || b.end !== undefined)) break;
        step(state, this.rules);
      }
    } else if (raid) {
      state.invasion = { strength: 60, arrives: state.tick + perDay * 3, tribute: 100 };
    }
    this.session.replaceState(state);
    this.playing = true;
    this.centerOnCity();
    this.modal.close();
    this.setSpeed(DEFAULT_SPEED);
  }

  // --- Session -------------------------------------------------------------

  private newState(episode?: string, map?: MapKind): GameState {
    return createGame(this.rules, {
      seed: Math.floor(Math.random() * 2 ** 31),
      difficulty: this.preferredDifficulty(),
      ...(episode ? { episode } : {}),
      ...(map && !episode ? { map } : {}),
    });
  }

  /** Difficulté mémorisée si elle existe encore dans les règles, sinon celle par défaut. */
  private preferredDifficulty(): string {
    const saved = SaveStore.difficulty();
    return saved && findDifficulty(this.rules, saved) ? saved : this.rules.difficulty.default;
  }

  private createSession(state: GameState): GameSession {
    const session = new GameSession(this.rules, state, new LocalCommandSource());
    session.subscribe({
      onEvents: (events) => this.onEvents(events),
      onCommandRejected: (error) => this.messages.push(this.i18n.t(`error.${error}`), "bad"),
    });
    return session;
  }

  private onEvents(events: GameEvent[]): void {
    this.audio.play(events);
    for (const e of events) {
      const message = describeEvent(
        e,
        this.rules,
        this.i18n,
        this.session.state.scenario.objectives,
      );
      if (message) {
        this.messages.push(message.text, message.tone);
        this.voice.say(e, message.text);
      }
      if (e.type === "newMonth") this.autosave();
      if (e.type === "victory" || e.type === "defeat") this.showEnd(e.type === "victory");
    }
  }

  private startNewGame(tutorial: boolean, episode?: string, map?: MapKind): void {
    SaveStore.setTutorial(tutorial);
    this.tutorial.setEnabled(tutorial);
    this.session.replaceState(this.newState(episode, map));
    SaveStore.clearAutosave();
    this.playing = true;
    this.select(null);
    this.selectTool(INSPECT);
    this.centerOnCity();
    this.modal.close();
    this.setSpeed(DEFAULT_SPEED);
  }

  private autosave(): void {
    if (this.playing) SaveStore.autosave(this.session.state);
  }

  private save(slot: number): void {
    SaveStore.save(this.session.state, slot);
    this.messages.push(this.i18n.t("hud.saved"), "good");
  }

  private load(slot: number): void {
    const state = SaveStore.load(slot);
    if (!state) return this.messages.push(this.i18n.t("hud.noSave"), "bad");
    this.session.replaceState(state);
    this.playing = true;
    this.select(null);
    this.centerOnCity();
    this.messages.push(this.i18n.t("hud.loaded"), "good");
  }

  /** Centre sur les bâtiments existants, sinon sur le milieu de la carte. */
  private centerOnCity(): void {
    const buildings = this.session.state.buildings;
    if (buildings.length === 0) {
      this.renderer.centerOn(this.rules.map.width / 2, this.rules.map.height / 2);
      return;
    }
    const x = buildings.reduce((s, b) => s + b.x, 0) / buildings.length;
    const y = buildings.reduce((s, b) => s + b.y, 0) / buildings.length;
    this.renderer.centerOn(x, y);
  }

  // --- Fenêtres --------------------------------------------------------------

  /** Met le jeu en pause pendant une fenêtre et restaure la vitesse ensuite. */
  private openModal(
    content: Node[],
    options: { wide?: boolean; dismissable?: boolean } = {},
  ): void {
    if (!this.modal.isOpen) this.resumeSpeed = this.loop.speed || DEFAULT_SPEED;
    this.setSpeed(0);
    this.modal.open(content, {
      ...options,
      onClose: () => {
        this.openPanel = null;
        this.setSpeed(this.resumeSpeed);
      },
    });
  }

  private showMainMenu(): void {
    const hasSave = this.session.state.tick > 0 || this.session.state.buildings.length > 0;
    this.openModal(
      mainMenu(this.i18n, {
        hasSave,
        tutorial: SaveStore.tutorialEnabled(),
        difficulties: this.rules.difficulty.levels.map((d) => d.id),
        difficulty: this.preferredDifficulty(),
        onContinue: () => {
          this.playing = true;
          this.tutorial.setEnabled(SaveStore.tutorialEnabled());
          this.modal.close();
        },
        maps: [...MAP_KINDS],
        onNewGame: (tutorial, difficulty, map) => {
          SaveStore.setDifficulty(difficulty);
          this.startNewGame(tutorial, undefined, map);
        },
        onCampaign: () => this.showCampaign(),
        onLocale: (l) => {
          this.setLocale(l);
          this.showMainMenu();
        },
      }),
      { dismissable: false },
    );
  }

  private showGameMenu(): void {
    this.openModal(
      gameMenu(this.i18n, this.rules, SaveStore.slots(), {
        onResume: () => this.modal.close(),
        onSave: (slot) => {
          this.save(slot);
          this.modal.close();
        },
        onLoad: (slot) => {
          this.load(slot);
          this.modal.close();
        },
        onNewGame: () => {
          if (window.confirm(this.i18n.t("menu.confirmNew")))
            this.startNewGame(SaveStore.tutorialEnabled());
        },
        onMainMenu: () => {
          this.autosave();
          this.playing = false;
          this.modal.close();
          this.showMainMenu();
        },
        onLocale: (l) => {
          this.setLocale(l);
          this.showGameMenu();
        },
      }),
    );
  }

  private showPanel(panel: Exclude<OpenPanel, null>): void {
    this.openPanel = panel;
    this.refreshPanel();
  }

  private readonly advisorActions: AdvisorActions = {
    onTab: (id) => this.showPanel(id),
    onClose: () => this.modal.close(),
    onTax: (setting) => {
      this.session.issue({ type: "setTax", setting });
      // La commande s'applique au prochain tick : on l'avance aussitôt (jeu en pause).
      this.session.advance();
      this.refreshPanel();
    },
    onWage: (setting) => {
      this.session.issue({ type: "setWage", setting });
      this.session.advance();
      this.refreshPanel();
    },
    onTribute: () => {
      this.session.issue({ type: "payTribute" });
      this.session.advance();
      this.refreshPanel();
    },
    world: {
      onOpenRoute: (city) => {
        this.session.issue({ type: "openRoute", city });
        this.session.advance();
        this.messages.push(
          this.i18n.t("world.routeOpened", { city: this.i18n.t(`city.${city}.name`) }),
          "good",
        );
        this.refreshPanel();
      },
      onTradeOrder: (resource, mode, keep) => {
        this.session.issue({ type: "setTradeOrder", resource, mode, keep });
        this.session.advance();
        this.refreshPanel();
      },
      onRefresh: () => this.refreshPanel(),
      onFulfill: () => {
        this.session.issue({ type: "fulfillRequest" });
        this.session.advance();
        this.refreshPanel();
      },
      onExpedition: (city, huscarls, drakkars) => {
        const command = { type: "sendExpedition" as const, city, huscarls, drakkars };
        const check = validateCommand(this.session.state, this.rules, command);
        if (!check.ok) {
          this.messages.push(this.i18n.t(`error.${check.error}`), "bad");
          return;
        }
        this.session.issue(command);
        this.session.advance();
        this.messages.push(
          this.i18n.t("world.expedition.sent", { city: this.i18n.t(`city.${city}.name`) }),
          "good",
        );
        this.refreshPanel();
      },
      onGift: (city) => {
        this.session.issue({ type: "sendGift", city });
        this.session.advance();
        this.messages.push(
          this.i18n.t("world.giftSent", { city: this.i18n.t(`city.${city}.name`) }),
          "good",
        );
        this.refreshPanel();
      },
    },
  };

  private refreshPanel(): void {
    const state = this.session.state;
    const panel = this.openPanel;
    if (panel === null) return;
    if (panel !== "gods" && panel !== "objectives") {
      this.openModal(advisorPanel(panel, state, this.rules, this.i18n, this.advisorActions), {
        wide: true,
      });
      this.openPanel = panel;
      return;
    }
    const tabs = advisorTabs(panel, this.i18n, this.advisorActions);
    if (this.openPanel === "gods") {
      const keep = this.openPanel;
      this.openModal(
        [
          tabs,
          ...godsPanel(
            state,
            this.rules,
            this.i18n,
            (god) => {
              this.session.issue({ type: "festival", god });
              // La commande s'applique au prochain tick : on l'avance aussitôt (jeu en pause).
              this.session.advance();
              this.messages.push(
                this.i18n.t("panel.festivalHeld", { god: this.i18n.t(`god.${god}.name`) }),
                "good",
              );
              this.openPanel = keep;
              this.refreshPanel();
            },
            (god) => {
              this.session.issue({ type: "requestHelp", god });
              this.session.advance();
              this.openPanel = keep;
              this.refreshPanel();
            },
            () => {
              this.session.issue({ type: "sendOnQuest" });
              this.session.advance();
              this.openPanel = keep;
              this.refreshPanel();
            },
          ),
        ],
        { wide: true },
      );
      this.openPanel = keep;
    } else if (this.openPanel === "objectives") {
      const keep = this.openPanel;
      this.openModal([tabs, ...objectivesPanel(state, this.rules, this.i18n)], { wide: true });
      this.openPanel = keep;
    }
  }

  private showEnd(won: boolean): void {
    const episode = this.session.state.scenario.episode;
    const episodes = this.rules.campaign ?? [];
    if (won && episode) SaveStore.markEpisodeDone(episode);
    const next = episode ? episodes[episodes.findIndex((e) => e.id === episode) + 1] : undefined;
    this.openModal(
      endScreen(
        won,
        this.i18n,
        () => this.modal.close(),
        () => this.startNewGame(false, episode ?? undefined),
        next ? () => this.startNewGame(false, next.id) : undefined,
      ),
      { dismissable: false },
    );
  }

  /** Écran de la campagne (depuis le menu principal). */
  private showCampaign(): void {
    this.openModal(
      campaignScreen(this.rules, this.i18n, {
        episodes: this.rules.campaign ?? [],
        done: SaveStore.episodesDone(),
        onPlay: (id) => this.startNewGame(false, id),
        onBack: () => this.showMainMenu(),
      }),
      { dismissable: false, wide: true },
    );
  }

  // --- Outils --------------------------------------------------------------

  private selectTool(tool: Tool): void {
    this.tool = tool;
    this.side.setTool(tool);
  }

  /** `painting` : tracé continu, on ignore en silence les cases impossibles (sauf manque d'argent). */
  private useTool(tile: Vec, painting: boolean): void {
    const state = this.session.state;
    switch (this.tool.kind) {
      case "inspect":
        this.select(buildingAt(state, tile.x, tile.y) ?? null);
        break;
      case "demolish":
        if (buildingAt(state, tile.x, tile.y) || ruinAt(state, tile.x, tile.y)) {
          const check = validateCommand(state, this.rules, { type: "demolish", ...tile });
          if (!check.ok) this.messages.push(this.i18n.t(`error.${check.error}`), "bad");
          else this.session.issue({ type: "demolish", x: tile.x, y: tile.y });
        }
        break;
      case "squad": {
        if (painting) break;
        const sq = state.squad;
        // Un clic sur la troupe la renvoie à la halle des guerriers.
        if (sq && Math.abs(sq.x - tile.x) <= 0 && Math.abs(sq.y - tile.y) <= 0) {
          this.session.issue({ type: "recallSquad" });
          this.messages.push(this.i18n.t("squad.recalled"), "info");
          break;
        }
        const command = { type: "moveSquad" as const, x: tile.x, y: tile.y };
        const check = validateCommand(state, this.rules, command);
        if (!check.ok) this.messages.push(this.i18n.t(`error.${check.error}`), "bad");
        else this.session.issue(command);
        break;
      }
      case "roadblock": {
        // Un clic pose ou retire le barrage (pas de tracé continu : on basculerait sans arrêt).
        if (painting) break;
        const check = validateCommand(state, this.rules, {
          type: "toggleRoadblock",
          x: tile.x,
          y: tile.y,
        });
        if (!check.ok) {
          this.messages.push(this.i18n.t(`error.${check.error}`), "bad");
          break;
        }
        this.session.issue({ type: "toggleRoadblock", x: tile.x, y: tile.y });
        break;
      }
      case "build": {
        const origin = this.buildOrigin(tile, this.tool.building);
        const check = canPlace(state, this.rules, this.tool.building, origin.x, origin.y);
        if (!check.ok) {
          const silent =
            painting && check.error !== "notEnoughMoney" && check.error !== "notEnoughMaterials";
          if (!silent) this.messages.push(this.i18n.t(`error.${check.error}`), "bad");
          return;
        }
        this.audio.build();
        this.session.issue({
          type: "build",
          building: this.tool.building,
          x: origin.x,
          y: origin.y,
          ...(this.buildRotation ? { rotation: this.buildRotation } : {}),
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
    else this.info.show(building, this.session.state, this.rules, this.i18n);
  }

  private setSpeed(speed: number): void {
    if (speed > 0 && !this.modal.isOpen) this.resumeSpeed = speed;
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
    this.hud.soundOn = this.audio.enabled;
    this.hud.voiceOn = this.voice.enabled;
    this.voice.setLanguage(this.i18n.locale);
    this.hud.build(this.i18n, this.rules, this.loop.speed);
    this.side.build(this.i18n, this.rules, this.tool, this.renderer.viewMode);
    this.lastHudRefresh = 0;
  }

  // --- Image ---------------------------------------------------------------

  private frame(alpha: number): void {
    const state = this.session.state;
    const selected =
      this.selectedId === null
        ? null
        : (state.buildings.find((b) => b.id === this.selectedId) ?? null);
    if (this.selectedId !== null && !selected) this.select(null);

    this.renderer.render(state, this.rules, this.preview(), selected, alpha);
    this.minimap.update(state, this.rules, this.renderer.painted);

    const now = performance.now();
    if (now - this.lastHudRefresh > HUD_REFRESH_MS) {
      this.lastHudRefresh = now;
      this.hud.update(state, this.rules, this.i18n);
      this.side.update(state);
      this.tutorial.update(state, this.rules, this.i18n);
      if (selected) this.info.show(selected, state, this.rules, this.i18n);
    }
  }

  /** Tourne la carte d'un quart de tour. */
  private rotateMap(step: number): void {
    this.renderer.rotate(step, this.session.state.width);
  }

  /** Tourne le prochain bâtiment à poser d'un quart de tour (dans le sens de la vue). */
  private rotateBuilding(): void {
    this.buildRotation = (this.buildRotation + 1) % 4;
    if (this.tool.kind !== "build")
      this.messages.push(this.i18n.t("hud.rotateBuildingHint"), "info");
  }

  private preview(): Preview | null {
    if (!this.hover || this.modal.isOpen) return null;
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
      const radius = actionRadius(this.rules, this.tool.building);
      return {
        ...origin,
        size,
        valid,
        rotation: this.buildRotation,
        ...(radius ? { radius } : {}),
      };
    }
    if (this.tool.kind === "squad") {
      return { x: this.hover.x, y: this.hover.y, size: 1, valid: this.session.state.huscarls > 0 };
    }
    if (this.tool.kind === "roadblock") {
      const road = buildingAt(this.session.state, this.hover.x, this.hover.y);
      const ok = road?.type === this.rules.roadBuildingId;
      return { x: this.hover.x, y: this.hover.y, size: 1, valid: ok };
    }
    if (this.tool.kind === "demolish") {
      const target =
        buildingAt(this.session.state, this.hover.x, this.hover.y) ??
        ruinAt(this.session.state, this.hover.x, this.hover.y);
      return target ? { x: target.x, y: target.y, size: target.size, valid: false } : null;
    }
    return null;
  }
}
