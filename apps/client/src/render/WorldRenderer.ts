/**
 * Rendu de la carte avec PixiJS : terrain, décor, bâtiments, animations.
 * Ne modifie jamais l'état : il ne fait que le dessiner.
 *
 * Couches (du fond vers l'avant) :
 *   terrain (redessiné au changement de saison) → scène triée en profondeur
 *   (arbres, rochers, bâtiments redessinés quand la cité change, personnages
 *   et gibier à chaque image, rangés entre eux) → effets (fumées, monstres,
 *   alertes) → vue thématique, aperçu et sélection → neige (écran).
 *
 * Chaque élément utilise l'image de `public/sprites/` si elle existe, sinon
 * son dessin vectoriel.
 */

import { Application, Container, Graphics, Sprite, Texture, TilingSprite } from "pixi.js";
import { drawBattle, drawSquad } from "./battle";
import { oceanCanvas, paintGround } from "./ground";
import {
  FIRE_WARNING,
  TERRAIN,
  buildingAt,
  dateFromTick,
  getBuildingRule,
  isEliteHouse,
  isHouse,
  isPaved,
  isRoadType,
  isWinterMonth,
  sanctuaryRemaining,
  terrainAt,
  tileIndex,
} from "@odin/core";
import type { Building, GameState, Rules } from "@odin/core";
import { appealAt } from "@odin/core";
import { drawBuilding, marketBaskets, roadblock, roofHeight } from "./buildings";
import {
  TILE_H,
  turn,
  depthAt,
  footprint,
  setElevation,
  setViewRotation,
  southCorner,
  tileToWorld,
  viewRotation,
  worldToTile,
} from "./iso";
import type { Vec } from "./iso";
import { PINE, SAND, SUMMER, WINTER, hash2, mix, shade } from "./palette";
import { birch, boulder, mountain, pine, ruins, stump, volcano } from "./shapes";
import { SpriteBank } from "./sprites";
import { paintMap } from "./paintedMap";
import type { GroundSources, PaintedMap } from "./paintedMap";
import { ROAD_RES, loadDetails, sharpGround } from "./groundShader";
import type { SharpGround } from "./groundShader";
import {
  daylight,
  detailAt,
  drawCloudShadows,
  drawDetail,
  drawFish,
  drawGulls,
  drawMist,
} from "./ambience";
import { drawViewMode } from "./viewModes";
import type { ViewMode } from "./viewModes";
import { drawDeer, drawWalker, jobOf, walkerPosition } from "./walkers";
import { drawGod, drawHero } from "./gods";

/** Neige sur la carte en hiver (désactivée pour l'instant). */
export const SNOW_VISUALS = false;

/** Clé d'image du sol pour chaque terrain. */
/** Agrandissement des images de sol pour que les tuiles se recouvrent (pas de jointures). */
const GROUND_OVERLAP = 1.04;

/**
 * Ombrage du relief : une pente tournée vers la lumière (venue du nord-ouest
 * de l'écran) reste claire, une pente tournée vers le sud-est s'assombrit.
 */
function slopeTint(state: GameState, x: number, y: number): number {
  if (!state.elevation) return 0xffffff;
  const W = state.width + 1;
  const h = (i: number, j: number): number => state.elevation![(y + j) * W + x + i] ?? 0;
  const gx = (h(1, 0) + h(1, 1) - h(0, 0) - h(0, 1)) / 2;
  const gy = (h(0, 1) + h(1, 1) - h(0, 0) - h(1, 0)) / 2;
  const b = Math.max(0.78, Math.min(1, 1 - 0.1 * (gx + gy)));
  const c = Math.round(b * 255);
  return (c << 16) | (c << 8) | c;
}

/**
 * Calque flou (basse résolution) : chaque case pour laquelle `color` rend une
 * couleur est peinte, puis le tout est flouté : un dégradé sans quadrillage.
 */
function blurredOverlay(
  sprite: Sprite,
  state: GameState,
  blur: number,
  color: (x: number, y: number) => string | null,
): void {
  const old = sprite.texture;
  sprite.texture = Texture.EMPTY;
  if (old !== Texture.EMPTY) old.destroy(true);
  if (typeof document === "undefined") return;
  const W = state.width;
  const H = state.height;
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const [x, y] of [
    [0, 0],
    [W, 0],
    [0, H],
    [W, H],
  ] as const) {
    const p = tileToWorld(x, y);
    minX = Math.min(minX, p.x);
    maxX = Math.max(maxX, p.x);
    minY = Math.min(minY, p.y);
    maxY = Math.max(maxY, p.y);
  }
  const S = 0.25; // basse résolution : le flou cache tout
  const pad = 40;
  const cw = Math.ceil((maxX - minX) * S) + pad * 2;
  const ch = Math.ceil((maxY - minY) * S) + pad * 2;
  const shapes = document.createElement("canvas");
  shapes.width = cw;
  shapes.height = ch;
  const ctx = shapes.getContext("2d");
  if (!ctx) return;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const c = color(x, y);
      if (!c) continue;
      const f = footprint(x, y, 1);
      ctx.fillStyle = c;
      ctx.beginPath();
      for (let i = 0; i < f.length; i += 2) {
        const px = (f[i]! - minX) * S + pad;
        const py = (f[i + 1]! - minY) * S + pad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    }
  }
  const out = document.createElement("canvas");
  out.width = cw;
  out.height = ch;
  const octx = out.getContext("2d");
  if (!octx) return;
  octx.filter = `blur(${blur}px)`;
  octx.drawImage(shapes, 0, 0);
  sprite.texture = Texture.from(out);
  sprite.position.set(minX - pad / S, minY - pad / S);
  sprite.scale.set(1 / S);
}

/** Une forêt à une ou deux cases ? */
function forestNear(state: GameState, x: number, y: number): boolean {
  for (let dy = -2; dy <= 2; dy++)
    for (let dx = -2; dx <= 2; dx++)
      if (Math.abs(dx) + Math.abs(dy) <= 2 && terrainAt(state, x + dx, y + dy) === TERRAIN.Forest)
        return true;
  return false;
}

/** La case est-elle en pente (coins à des hauteurs différentes) ? */
function isSlope(state: GameState, x: number, y: number): boolean {
  const e = state.elevation;
  if (!e) return false;
  const W = state.width + 1;
  const h = e[y * W + x];
  return e[y * W + x + 1] !== h || e[(y + 1) * W + x] !== h || e[(y + 1) * W + x + 1] !== h;
}

/** Ordre des sols pour les fondus : un sol plus « fort » déborde sur les plus faibles. */
const GROUND_RANK: Record<string, number> = {
  "terrain/water": 0,
  "terrain/sand": 1,
  "terrain/grass": 2,
  "terrain/meadow": 3,
  "terrain/forest": 4,
  "terrain/rock": 5,
};

const TERRAIN_KEYS: Record<number, string> = {
  [TERRAIN.Grass]: "terrain/grass",
  [TERRAIN.Water]: "terrain/water",
  // Forêt : herbe, assombrie par le calque de sous-bois (pas de carreaux bruns).
  [TERRAIN.Forest]: "terrain/grass",
  [TERRAIN.Rock]: "terrain/rock",
  [TERRAIN.Stump]: "terrain/grass",
  [TERRAIN.Meadow]: "terrain/meadow",
  [TERRAIN.Mountain]: "terrain/rock",
  [TERRAIN.Volcano]: "terrain/rock",
};

/**
 * Clé d'image d'un bâtiment (les maisons changent d'image à chaque niveau ;
 * les domaines de notables continuent la numérotation : level-7, 8, 9).
 */
export function buildingKey(b: Building, rules: Rules): string {
  // Sanctuaire en chantier : l'image ne montre que l'édifice achevé.
  if (sanctuaryRemaining(b, rules) > 0) return `site/${b.type}`;
  if (!isHouse(b, rules)) return `building/${b.type}`;
  if (b.residents === 0) return isEliteHouse(b, rules) ? "building/manor" : "house/empty";
  return `house/level-${b.level}`;
}

export interface Preview {
  x: number;
  y: number;
  size: number;
  valid: boolean;
  /** Rayon d'action du bâtiment (service, entrepôt, défense), s'il en a un. */
  radius?: number;
  /** Orientation du bâtiment à poser : une flèche montre sa façade. */
  rotation?: number;
}

interface Flake {
  x: number;
  y: number;
  speed: number;
  drift: number;
}

export class WorldRenderer {
  readonly app = new Application();
  readonly world = new Container();
  readonly sprites = new SpriteBank();
  /** Vue thématique affichée (eau, nourriture, emploi…). */
  viewMode: ViewMode = "normal";
  private readonly terrainLayer = new Graphics();
  private readonly terrainSprites = new Container();
  private readonly paintedGround = new Sprite();
  /** Sol net (grain des textures ChatGPT par la carte graphique), si disponible. */
  private readonly sharpGround = new Container();
  private groundToken = 0;
  private sharp: SharpGround | null = null;
  /** Océan tout autour de la carte (au lieu du noir). */
  private readonly ocean = new TilingSprite({
    texture: Texture.EMPTY,
    width: 60000,
    height: 30000,
  });
  /**
   * Terres hors carte (on est sur un continent, comme dans Zeus) : la prairie
   * continue un peu au-delà du bord puis s'assombrit. Elle cache l'océan de
   * fond, qui ne se voit plus qu'à travers l'eau de la carte.
   */
  private readonly beyond = new Graphics();
  /** Hauts-fonds turquoise le long des rives (flou, sans quadrillage). */
  private readonly shallows = new Sprite();
  /** Taches d'herbe sèche ou grasse (flou). */
  private readonly patches = new Sprite();
  /** Terre battue autour des chemins (usure, flou). */
  private readonly roadWear = new Sprite();
  /** Sous-bois assombri sous les forêts (flou). */
  private readonly undergrowth = new Sprite();
  /** Falaises du bord de la carte, côté terre. */
  private readonly cliffLayer = new Graphics();
  /** Cascades (eau au pied d'une montagne) et volcans, animés. */
  private waterfalls: Array<[number, number]> = [];
  private volcanoes: Array<[number, number]> = [];
  /**
   * Scène triée en profondeur : une bande par diagonale (x + y). Bande k :
   * décor et bâtiments (zIndex k), puis les personnages (zIndex k + 0,5), qui
   * passent ainsi derrière ce qui est devant eux.
   */
  private readonly scene = new Container({ sortableChildren: true });
  private readonly ground = new Container();
  private staticBands = new Map<number, Container>();
  private walkerBands = new Map<number, Graphics>();
  private readonly fxLayer = new Graphics();
  private readonly overlayLayer = new Graphics();
  private readonly snowLayer = new Graphics();
  /** Ombres de nuages, brume, oiseaux : au-dessus du décor. */
  private readonly ambientLayer = new Graphics();
  /** Voile de lumière (aube, soir, nuit), sur tout l'écran. */
  private readonly lightLayer = new Graphics();
  /** Sol peint de la carte (repris par la mini-carte). */
  painted: PaintedMap | null = null;
  /** Cases d'eau (pour les oiseaux, poissons et brume). */
  private waterTiles: Array<[number, number]> = [];
  /** Automne : les deux mois avant l'hiver. */
  private autumn = false;
  private drawnTerrainKey = "";
  private drawnObjectsKey = "";
  private flakes: Flake[] = [];

  async init(host: HTMLElement): Promise<void> {
    await this.app.init({
      resizeTo: host,
      preference: "webgl",
      background: 0x22557f,
      antialias: true,
      autoDensity: true,
      resolution: Math.min(window.devicePixelRatio, 2),
    });
    host.appendChild(this.app.canvas);
    await this.sprites.load();
    this.ground.zIndex = -1e6;
    this.scene.addChild(this.ground);
    this.ocean.position.set(-30000, -15000);
    this.world.addChild(
      this.ocean,
      this.beyond,
      this.shallows,
      this.paintedGround,
      this.sharpGround,
      this.cliffLayer,
      this.terrainLayer,
      this.terrainSprites,
      this.patches,
      this.undergrowth,
      this.roadWear,
      this.scene,
      this.ambientLayer,
      this.fxLayer,
      this.overlayLayer,
    );
    this.app.stage.addChild(this.world, this.lightLayer, this.snowLayer);
    this.flakes = Array.from({ length: 140 }, (_, i) => ({
      x: hash2(i, 1) * 2000,
      y: hash2(i, 2) * 1200,
      speed: 0.4 + hash2(i, 3) * 0.8,
      drift: hash2(i, 4) * 2 - 1,
    }));
  }

  /** Tourne la carte d'un quart de tour (+1 ou −1) en gardant le même centre. */
  rotate(step: number, mapSize: number): void {
    const center = this.screenToTileExact(this.app.screen.width / 2, this.app.screen.height / 2);
    setViewRotation(viewRotation() + step, mapSize);
    this.drawnTerrainKey = "";
    this.centerOn(center.x, center.y);
  }

  get rotation(): number {
    return viewRotation();
  }

  private screenToTileExact(sx: number, sy: number): Vec {
    const t = this.screenToTile(sx, sy);
    return { x: t.x + 0.5, y: t.y + 0.5 };
  }

  centerOn(tileX: number, tileY: number): void {
    const p = tileToWorld(tileX, tileY);
    const s = this.world.scale.x;
    this.world.position.set(
      this.app.screen.width / 2 - p.x * s,
      this.app.screen.height / 2 - p.y * s,
    );
  }

  /** Coordonnées écran (relatives au canevas) → tuile. */
  screenToTile(sx: number, sy: number): Vec {
    const s = this.world.scale.x;
    return worldToTile((sx - this.world.x) / s, (sy - this.world.y) / s);
  }

  /** `alpha` : fraction du tick en cours (0–1), pour des mouvements fluides. */
  render(
    state: GameState,
    rules: Rules,
    preview: Preview | null,
    selected: Building | null,
    alpha = 0,
  ): void {
    setElevation(state.elevation, state.width, state.height);
    const date = dateFromTick(state.tick, rules);
    // Pas de carte enneigée pour l'instant (choix du joueur, Zeus n'en a pas) :
    // l'hiver reste une saison du jeu, mais le décor garde ses couleurs d'été.
    const winter = SNOW_VISUALS && isWinterMonth(rules, date.month);

    const winters = rules.seasons.winterMonths;
    this.autumn =
      !winter &&
      (winters.includes((date.month + 1) % rules.time.monthsPerYear) ||
        winters.includes((date.month + 2) % rules.time.monthsPerYear));
    const terrainKey = `${state.seed}:${state.width}:${winter}:${this.autumn}:${viewRotation()}`;
    if (terrainKey !== this.drawnTerrainKey) {
      this.drawTerrain(state, winter);
      this.drawnTerrainKey = terrainKey;
      this.drawnObjectsKey = "";
    }
    const objectsKey = `${terrainKey}:${state.revision}:${date.totalDays}`;
    if (objectsKey !== this.drawnObjectsKey) {
      this.drawObjects(state, rules, winter);
      this.drawnObjectsKey = objectsKey;
    }
    const now = performance.now();
    // Eau vivante : la houle dérive lentement, les hauts-fonds respirent.
    this.ocean.tilePosition.set((now * 0.006) % 4096, Math.sin(now / 2600) * 6);
    this.shallows.alpha = 0.85 + Math.sin(now / 1900) * 0.15;
    this.drawAmbience(state, rules, now);
    this.drawFx(state, rules, now, alpha);
    this.scene.alpha = this.viewMode === "normal" ? 1 : 0.45;
    this.fxLayer.alpha = this.scene.alpha;
    this.drawOverlay(state, rules, preview, selected);
    this.drawSnow(winter, now);
  }

  // --- Terrain --------------------------------------------------------------

  private drawTerrain(state: GameState, winter: boolean): void {
    const g = this.terrainLayer.clear();
    for (const child of this.terrainSprites.removeChildren()) child.destroy();
    const palette = winter ? WINTER : SUMMER;
    this.drawCoast(state, winter);
    this.drawShallows(state, winter);
    this.waterTiles = [];
    for (let y = 0; y < state.height; y++)
      for (let x = 0; x < state.width; x++)
        if (state.terrain[y * state.width + x] === TERRAIN.Water && hash2(x * 7, y * 3) > 0.55)
          this.waterTiles.push([x, y]);
    // Sol peint d'un seul tenant à partir des images (comme Zeus) : pas de quadrillage.
    const src = (k: string): CanvasImageSource | undefined =>
      this.sprites.source(`terrain/${k}`, winter) ?? undefined;
    const sources: GroundSources = {};
    for (const k of [
      "grass",
      "meadow",
      "sand",
      "rock",
      "forest",
      "cliff",
      "dry",
      "lush",
      "dirt",
    ] as const) {
      const s = src(k);
      if (s) sources[k] = s;
    }
    const map = this.sprites.has("terrain/grass")
      ? paintMap(state, sources, { winter, autumn: this.autumn })
      : null;
    this.painted = map;
    if (map) {
      const old = this.paintedGround.texture;
      this.paintedGround.texture = Texture.from(map.canvas);
      if (old !== Texture.EMPTY) old.destroy(true);
      this.paintedGround.position.set(map.x, map.y);
      this.paintedGround.scale.set(1 / map.scale);
      this.paintedGround.visible = true;
      this.attachSharpGround(state, map, winter);
      blurredOverlay(this.patches, state, 1, () => null);
      blurredOverlay(this.undergrowth, state, 1, () => null);
      return;
    }
    this.paintedGround.scale.set(1);
    this.paintedGround.visible = true;
    this.attachSharpGround(state, null, winter);
    this.drawGroundPatches(state, winter);
    this.drawUndergrowth(state, winter);
    if (!this.sprites.has("terrain/grass")) {
      // Pas d'images de sol : sol peint d'un seul tenant.
      const painted = paintGround(state, winter);
      const old = this.paintedGround.texture;
      this.paintedGround.texture = Texture.from(painted.canvas);
      if (old !== Texture.EMPTY) old.destroy(true);
      this.paintedGround.position.set(painted.x, painted.y);
      return;
    }
    const keyAt = (x: number, y: number): string | undefined => {
      const t = state.terrain[tileIndex(state, x, y)] ?? TERRAIN.Grass;
      const sand = t === TERRAIN.Grass && this.nearWater(state, x, y);
      if (sand && this.sprites.has("terrain/sand")) return "terrain/sand";
      // Pente autour des montagnes : paroi rocheuse, comme les falaises de Zeus.
      if (
        (t === TERRAIN.Grass || t === TERRAIN.Meadow) &&
        isSlope(state, x, y) &&
        this.sprites.has("terrain/rock")
      )
        return "terrain/rock";
      return TERRAIN_KEYS[t];
    };
    const blends: Array<{ sprite: Sprite; rank: number }> = [];
    for (let y = 0; y < state.height; y++) {
      for (let x = 0; x < state.width; x++) {
        const t = state.terrain[tileIndex(state, x, y)] ?? TERRAIN.Grass;
        const sand = t === TERRAIN.Grass && this.nearWater(state, x, y);
        const n = hash2(x, y);
        const key = keyAt(x, y);
        // Eau : rien à dessiner, l'océan continu (sans quadrillage) se voit au travers.
        if (t === TERRAIN.Water && this.sprites.has("terrain/grass")) continue;
        // Sol fondu : ce terrain déborde en douceur sur les voisins moins « forts ».
        if (key && this.sprites.has(key)) {
          const rank = GROUND_RANK[key] ?? 0;
          const spills = [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
          ].some(([dx, dy]) => {
            const nx = x + dx!;
            const ny = y + dy!;
            if (nx < 0 || ny < 0 || nx >= state.width || ny >= state.height) return false;
            const other = keyAt(nx, ny);
            return other !== undefined && other !== key && (GROUND_RANK[other] ?? 0) < rank;
          });
          if (spills) {
            const blend = this.sprites.makeFeathered(key, tileToWorld(x + 0.5, y + 0.5), n, winter);
            if (blend) {
              blend.tint = slopeTint(state, x, y);
              blends.push({ sprite: blend, rank });
            }
          }
        }
        if (key && this.sprites.has(key)) {
          // Image du sol, centrée sur la tuile et un peu plus grande qu'elle :
          // les tuiles voisines se chevauchent et cachent leurs bords estompés.
          // Sur une pente, la tuile est étirée pour couvrir le losange incliné.
          const corners = footprint(x, y, 1);
          let minX = Infinity;
          let maxX = -Infinity;
          let minY = Infinity;
          let maxY = -Infinity;
          for (let i = 0; i < corners.length; i += 2) {
            minX = Math.min(minX, corners[i]!);
            maxX = Math.max(maxX, corners[i]!);
            minY = Math.min(minY, corners[i + 1]!);
            maxY = Math.max(maxY, corners[i + 1]!);
          }
          const center = { x: (minX + maxX) / 2, y: (minY + maxY) / 2 };
          const tile = this.sprites.make(key, 1, center, n, winter);
          if (tile) {
            tile.anchor.set(0.5, 0.5);
            tile.width = (maxX - minX) * GROUND_OVERLAP;
            tile.height = (maxY - minY) * GROUND_OVERLAP;
            if (state.elevation) {
              // Sous-couche de la couleur du sol : bouche les jours entre paliers.
              g.poly(corners).fill({ color: shade(palette[t], 0.9) });
            }
            tile.tint = slopeTint(state, x, y);
            this.terrainSprites.addChild(tile);
            continue;
          }
        }
        let color = palette[t];
        if (sand && !winter) color = SAND;
        color = shade(color, 0.92 + n * 0.1);
        g.poly(footprint(x, y, 1)).fill({ color });
        if (t === TERRAIN.Water && n > 0.75) {
          const c = tileToWorld(x + 0.5, y + 0.5);
          g.moveTo(c.x - 8, c.y)
            .lineTo(c.x + 8, c.y)
            .stroke({ width: 1, color: mix(color, 0xffffff, 0.35) });
        }
      }
    }
    // Fondus par-dessus toutes les tuiles de base.
    // Les sols les plus « forts » en dernier, par-dessus les autres fondus.
    blends.sort((a, b) => a.rank - b.rank);
    for (const b of blends) this.terrainSprites.addChild(b.sprite);
  }

  /** Hauts-fonds : l'eau s'éclaircit près des rives, en dégradé flou. */
  /** Remplace le sol peint par sa version nette dès que les textures sont chargées. */
  private attachSharpGround(state: GameState, map: PaintedMap | null, winter: boolean): void {
    const token = ++this.groundToken;
    for (const c of this.sharpGround.removeChildren()) c.destroy();
    this.sharp = null;
    if (!map) return;
    void loadDetails(winter).then((details) => {
      if (!details || token !== this.groundToken) return;
      try {
        this.sharp = sharpGround(state, map, details, winter);
        this.sharpGround.addChild(this.sharp.mesh);
        this.paintedGround.visible = false;
        // Redessine le décor : les chemins passent dans le sol net.
        this.drawnObjectsKey = "";
      } catch (err) {
        console.warn("Sol net indisponible", err);
      }
    });
  }

  /**
   * Chemins dans le sol net : un tracé de terre aux bords irréguliers d'une case
   * à l'autre. Leur revêtement suit le cachet du quartier, comme dans Zeus :
   * terre, puis gravier, pavés, et dalles près des plus beaux bâtiments.
   */
  private paintRoads(state: GameState, rules: Rules, sharp: SharpGround): void {
    const R = ROAD_RES;
    const W = state.width;
    const c = sharp.roads.getContext("2d")!;
    c.clearRect(0, 0, sharp.roads.width, sharp.roads.height);
    const roadAt = new Set<number>();
    const pathAt = new Set<number>();
    for (const b of state.buildings)
      if (isRoadType(rules, b.type)) {
        roadAt.add(b.y * W + b.x);
        if (b.type === rules.roadBuildingId || !isPaved(b, rules)) pathAt.add(b.y * W + b.x);
      }
    const sources = state.buildings.filter(
      (b) => getBuildingRule(rules, b.type).appeal && isPaved(b, rules),
    );
    const level = (x: number, y: number): number => {
      let q = 0;
      for (const s of sources) {
        const a = getBuildingRule(rules, s.type).appeal!;
        const dx = Math.max(0, s.x - x, x - (s.x + s.size - 1));
        const dy = Math.max(0, s.y - y, y - (s.y + s.size - 1));
        q += appealAt(a.value, a.range, Math.max(dx, dy));
      }
      return q >= 12 ? 3 : q >= 6 ? 2 : q >= 2 ? 1 : 0;
    };
    const tmp = document.createElement("canvas");
    tmp.width = sharp.roads.width;
    tmp.height = sharp.roads.height;
    const t = tmp.getContext("2d")!;
    t.lineCap = "round";
    for (const i of pathAt) {
      const x = i % W;
      const y = (i - x) / W;
      const lv = level(x, y);
      const col = `rgb(255,${lv * 85},0)`;
      t.strokeStyle = col;
      t.fillStyle = col;
      const cx = (x + 0.5) * R;
      const cy = (y + 0.5) * R;
      let n = 0;
      for (const [dx, dy] of [
        [1, 0],
        [0, 1],
        [-1, 0],
        [0, -1],
      ] as const) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= W || ny >= state.height || !roadAt.has(ny * W + nx)) continue;
        n++;
        // Largeur qui varie un peu d'un tronçon à l'autre.
        t.lineWidth = R * (0.5 + hash2(x * 3 + dx, y * 5 + dy) * 0.18 + lv * 0.06);
        t.beginPath();
        t.moveTo(cx, cy);
        t.lineTo(cx + dx * R * 0.5, cy + dy * R * 0.5);
        t.stroke();
      }
      // Carrefours plus larges, culs-de-sac arrondis.
      t.beginPath();
      t.arc(cx, cy, R * (n >= 3 ? 0.42 : 0.3), 0, Math.PI * 2);
      t.fill();
    }
    c.filter = "blur(1px)";
    c.drawImage(tmp, 0, 0);
    c.filter = "none";
    sharp.refreshRoads();
  }

  private drawShallows(state: GameState, winter: boolean): void {
    const W = state.width;
    const H = state.height;
    const water = (x: number, y: number): boolean =>
      x < 0 || y < 0 || x >= W || y >= H || state.terrain[y * W + x] === TERRAIN.Water;
    const tint = winter ? "180,205,215" : "92,190,182";
    blurredOverlay(this.shallows, state, 5, (x, y) => {
      if (!water(x, y)) return null;
      let near = 3;
      for (let dy = -2; dy <= 2; dy++)
        for (let dx = -2; dx <= 2; dx++)
          if (!water(x + dx, y + dy)) near = Math.min(near, Math.max(Math.abs(dx), Math.abs(dy)));
      if (near > 2) return null;
      // Hiver : glace le long des rives.
      if (winter && near === 1) return "rgba(232,240,245,0.9)";
      return `rgba(${tint},${near === 1 ? 0.62 : 0.28})`;
    });
  }

  /** Herbe variée : grandes taches d'herbe sèche et d'herbe grasse, sans bords. */
  private drawGroundPatches(state: GameState, winter: boolean): void {
    if (winter) {
      blurredOverlay(this.patches, state, 6, () => null);
      return;
    }
    blurredOverlay(this.patches, state, 7, (x, y) => {
      const t = state.terrain[y * state.width + x];
      if (t !== TERRAIN.Grass) return null;
      // Bruit à grande échelle : deux octaves de hash lissées par le flou.
      const n = hash2(x >> 3, (y >> 3) + 11) * 0.65 + hash2(x >> 1, (y >> 1) + 23) * 0.35;
      if (this.autumn && n > 0.4)
        return `rgba(190,130,50,${Math.min(0.6, (n - 0.4) * 1.5).toFixed(2)})`; // herbe rousse
      if (n > 0.68) return `rgba(176,150,78,${((n - 0.68) * 1.6).toFixed(2)})`; // herbe sèche
      if (n < 0.3) return `rgba(52,96,30,${((0.3 - n) * 1.4).toFixed(2)})`; // herbe grasse
      return null;
    });
  }

  /** Sous-bois : l'herbe s'assombrit sous les forêts, sans bords nets. */
  private drawUndergrowth(state: GameState, winter: boolean): void {
    const color = winter ? "rgba(70,80,70,0.25)" : "rgba(34,52,18,0.72)";
    blurredOverlay(this.undergrowth, state, 4, (x, y) => {
      if (state.terrain[y * state.width + x] === TERRAIN.Forest) return color;
      // Lisière : l'ombre déborde un peu sur l'herbe voisine.
      for (const [dx, dy] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ] as const)
        if (terrainAt(state, x + dx, y + dy) === TERRAIN.Forest)
          return winter ? null : "rgba(34,52,18,0.25)";
      return null;
    });
  }

  /** Océan, falaises au bord de la carte, cascades et volcans. */
  private drawCoast(state: GameState, winter: boolean): void {
    const old = this.ocean.texture;
    this.ocean.texture = Texture.from(oceanCanvas(winter));
    if (old !== Texture.EMPTY) old.destroy(true);
    const g = this.cliffLayer.clear();
    const W = state.width;
    const H = state.height;
    const land = (x: number, y: number): boolean => {
      const t = terrainAt(state, x, y);
      return t !== undefined && t !== TERRAIN.Water;
    };
    // Bords de carte : la terre continue au-delà (continent), de plus en plus
    // sombre ; pas de mer infinie autour.
    const b = this.beyond.clear();
    const ring = (e: number): number[] =>
      [
        [-e, -e],
        [W + e, -e],
        [W + e, H + e],
        [-e, H + e],
      ].flatMap(([tx, ty]) => {
        const p = tileToWorld(tx!, ty!);
        return [p.x, p.y];
      });
    const grass = winter ? [0xd8, 0xdf, 0xe2] : [0x6e, 0x7c, 0x3a];
    const sea = [0x2c, 0x5c, 0x86];
    const dark = [0x14, 0x18, 0x0e];
    const hex = (c: number[]): number => (c[0]! << 16) | (c[1]! << 8) | c[2]!;
    const BANDS = 14;
    const REACH = 7;
    b.rect(-40000, -20000, 80000, 40000)
      .fill({ color: hex(dark) })
      .poly(ring(REACH))
      .cut();
    // Chaque case du bord se prolonge vers l'extérieur avec sa couleur (prairie
    // ou eau), qui s'assombrit en s'éloignant. Les coins suivent la case du coin.
    const OUT = [
      [0, -1],
      [1, 0],
      [0, 1],
      [-1, 0],
    ] as const;
    const strip = (x: number, y: number, dir: number): void => {
      const [ox, oy] = OUT[dir]!;
      const ax = x + (dir === 1 ? 1 : 0);
      const ay = y + (dir === 2 ? 1 : 0);
      const bx = ax + (dir === 0 || dir === 2 ? 1 : 0);
      const by = ay + (dir === 1 || dir === 3 ? 1 : 0);
      // Les cases du coin débordent sur le coin extérieur.
      const along = dir === 0 || dir === 2 ? [1, 0] : [0, 1];
      const first = (dir === 0 || dir === 2 ? x : y) === 0;
      const last = dir === 0 || dir === 2 ? x === W - 1 : y === H - 1;
      // Part d'eau le long du bord, moyennée et de plus en plus floue en
      // s'éloignant : rivières et côtes se fondent dans la terre sans angles.
      const len = dir === 0 || dir === 2 ? W : H;
      const at = (i: number): boolean => {
        const c = Math.min(len - 1, Math.max(0, i));
        return dir === 0
          ? !land(c, 0)
          : dir === 2
            ? !land(c, H - 1)
            : dir === 1
              ? !land(W - 1, c)
              : !land(0, c);
      };
      const pos = dir === 0 || dir === 2 ? x : y;
      const wetAt = (u: number, r: number): number => {
        let acc = 0;
        let sum = 0;
        for (let i = Math.floor(u - r - 1); i <= Math.ceil(u + r); i++) {
          const wgt = Math.max(0, 1 - Math.abs(i + 0.5 - u) / (r + 0.5));
          acc += (at(i) ? 1 : 0) * wgt;
          sum += wgt;
        }
        return sum > 0 ? acc / sum : 0;
      };
      const SUBS = 3;
      for (let k = 0; k < BANDS; k++) {
        const d0 = (REACH * k) / BANDS;
        const d1 = (REACH * (k + 1)) / BANDS;
        const f0 = 0.55 + 0.45 * ((k + 0.5) / BANDS) ** 1.2;
        for (let j = 0; j < SUBS; j++) {
          const u0 = j / SUBS;
          const u1 = (j + 1) / SUBS;
          const wet = wetAt(pos + (u0 + u1) / 2, 0.4 + (d0 + d1) * 0.45);
          // L'eau s'éteint plus vite que la terre : pas de mer infinie.
          const f = Math.min(1, f0 + wet * 0.3 * ((k + 1) / BANDS) ** 0.5);
          const c = grass.map((v, i) => {
            const base = v + (sea[i]! - v) * wet;
            return Math.round(base + (dark[i]! - base) * f);
          });
          const p0x = ax + (bx - ax) * u0;
          const p0y = ay + (by - ay) * u0;
          const p1x = ax + (bx - ax) * u1;
          const p1y = ay + (by - ay) * u1;
          const s0 = first && j === 0 ? -d0 : 0;
          const s1 = first && j === 0 ? -d1 : 0;
          const e0 = last && j === SUBS - 1 ? d0 : 0;
          const e1 = last && j === SUBS - 1 ? d1 : 0;
          const pts = [
            [p0x + ox * d0 + along[0]! * s0, p0y + oy * d0 + along[1]! * s0],
            [p1x + ox * d0 + along[0]! * e0, p1y + oy * d0 + along[1]! * e0],
            [p1x + ox * d1 + along[0]! * e1, p1y + oy * d1 + along[1]! * e1],
            [p0x + ox * d1 + along[0]! * s1, p0y + oy * d1 + along[1]! * s1],
          ].flatMap(([tx, ty]) => {
            const p = tileToWorld(tx!, ty!);
            return [p.x, p.y];
          });
          b.poly(pts).fill({ color: hex(c) });
        }
      }
      // La route d'entrée (ou de sortie) continue hors carte et se perd au loin.
      const gate = [state.entry, state.exit].some((p) => p && p.x === x && p.y === y);
      if (gate) {
        const stone = [0xd6, 0xd2, 0xc6];
        const m = 0.22;
        for (let k = 0; k < BANDS; k++) {
          const d0 = (REACH * k) / BANDS;
          const d1 = (REACH * (k + 1)) / BANDS;
          const f = 0.4 + 0.6 * ((k + 0.5) / BANDS) ** 1.2;
          const c = stone.map((v, i) => Math.round(v + (dark[i]! - v) * f));
          const lo = [ax + (bx - ax) * m, ay + (by - ay) * m];
          const hi = [ax + (bx - ax) * (1 - m), ay + (by - ay) * (1 - m)];
          const pts = [
            [lo[0]! + ox * d0, lo[1]! + oy * d0],
            [hi[0]! + ox * d0, hi[1]! + oy * d0],
            [hi[0]! + ox * d1, hi[1]! + oy * d1],
            [lo[0]! + ox * d1, lo[1]! + oy * d1],
          ].flatMap(([tx, ty]) => {
            const p = tileToWorld(tx!, ty!);
            return [p.x, p.y];
          });
          b.poly(pts).fill({ color: hex(c) });
        }
      }
      // Côté carte : le sol s'assombrit doucement vers le bord, pour que la
      // jointure avec la terre hors carte ne se voie pas.
      const IN = 3;
      for (let k = 0; k < 8; k++) {
        const d0 = (-IN * k) / 8;
        const d1 = (-IN * (k + 1)) / 8;
        const pts = [
          [ax + ox * d0, ay + oy * d0],
          [bx + ox * d0, by + oy * d0],
          [bx + ox * d1, by + oy * d1],
          [ax + ox * d1, ay + oy * d1],
        ].flatMap(([tx, ty]) => {
          const p = tileToWorld(tx!, ty!);
          return [p.x, p.y];
        });
        g.poly(pts).fill({ color: hex(dark), alpha: 0.55 * (1 - (k + 0.5) / 8) ** 1.6 });
      }
    };
    for (let i = 0; i < W; i++) {
      strip(i, 0, 0);
      strip(i, H - 1, 2);
    }
    for (let i = 0; i < H; i++) {
      strip(0, i, 3);
      strip(W - 1, i, 1);
    }
    this.waterfalls = [];
    this.volcanoes = [];
    const high = (t: number | undefined): boolean =>
      t === TERRAIN.Mountain || t === TERRAIN.Volcano;
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const t = terrainAt(state, x, y);
        if (t === TERRAIN.Volcano) this.volcanoes.push([x, y]);
        // Cascade : rivière au pied d'une montagne (pas la mer du bord de carte).
        const edge = Math.min(x, y, W - 1 - x, H - 1 - y);
        if (
          t === TERRAIN.Water &&
          edge > 6 &&
          (high(terrainAt(state, x + 1, y)) ||
            high(terrainAt(state, x - 1, y)) ||
            high(terrainAt(state, x, y - 1)) ||
            high(terrainAt(state, x, y + 1)))
        )
          this.waterfalls.push([x, y]);
      }
    }
    // Une ou deux grandes cascades par carte (au cœur des massifs), pas une par case.
    const score = ([x, y]: [number, number]): number => {
      let n = 0;
      for (let dy = -2; dy <= 2; dy++)
        for (let dx = -2; dx <= 2; dx++) if (high(terrainAt(state, x + dx, y + dy))) n++;
      return n + hash2(x, y);
    };
    const ranked = [...this.waterfalls].sort((a, b) => score(b) - score(a));
    this.waterfalls = [];
    // Pas de cascade dessinée par le code (jugée laide) : on attend l'image peinte.
    if (!this.sprites.has("decor/waterfall")) return;
    for (const c of ranked) {
      if (this.waterfalls.length >= 2) break;
      if (this.waterfalls.every(([x, y]) => Math.abs(x - c[0]) + Math.abs(y - c[1]) >= 18))
        this.waterfalls.push(c);
    }
  }

  /** Face de l'image selon l'angle de vue et l'orientation du bâtiment (repli : face de base). */
  private faced(key: string, rotation: number): string {
    const suffix = ["", "@east", "@north", "@west"][(viewRotation() + rotation) % 4]!;
    return suffix && this.sprites.has(key + suffix) ? key + suffix : key;
  }

  /** Plage : bord de l'eau, et par endroits une deuxième rangée (rivage irrégulier). */
  private nearWater(state: GameState, x: number, y: number): boolean {
    const at = (dx: number, dy: number): boolean =>
      terrainAt(state, x + dx, y + dy) === TERRAIN.Water;
    if (at(1, 0) || at(-1, 0) || at(0, 1) || at(0, -1)) return true;
    // Plages plus larges en grandes anses, pas case par case.
    if (hash2(x >> 2, (y >> 2) + 57) < 0.55) return false;
    return (
      at(2, 0) ||
      at(-2, 0) ||
      at(0, 2) ||
      at(0, -2) ||
      at(1, 1) ||
      at(-1, -1) ||
      at(1, -1) ||
      at(-1, 1)
    );
  }

  // --- Décor et bâtiments -------------------------------------------------

  /** Bande statique de profondeur `k` (créée au besoin). */
  private staticBand(k: number): Container {
    let band = this.staticBands.get(k);
    if (!band) {
      band = new Container();
      band.zIndex = k;
      this.staticBands.set(k, band);
      this.scene.addChild(band);
    }
    return band;
  }

  /** Dernier dessin vectoriel de la bande (en crée un après une image). */
  private static tailGraphics(band: Container): Graphics {
    const last = band.children[band.children.length - 1];
    if (last instanceof Graphics) return last;
    const g = new Graphics();
    band.addChild(g);
    return g;
  }

  /**
   * Usure : la terre battue déborde des chemins (plus aux carrefours, où l'on
   * passe davantage), comme les bords de route usés de Zeus.
   */
  private drawRoadWear(state: GameState, rules: Rules, winter: boolean): void {
    const road = new Set<number>();
    for (const b of state.buildings)
      if (isRoadType(rules, b.type)) road.add(tileIndex(state, b.x, b.y));
    const color = winter ? "185,175,160" : "122,92,58";
    blurredOverlay(this.roadWear, state, 5, (x, y) => {
      if (!road.has(tileIndex(state, x, y))) {
        // Bas-côtés piétinés, et pas seulement sous le chemin.
        const side = [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ].some(([dx, dy]) => road.has(tileIndex(state, x + dx!, y + dy!)));
        return side && hash2(x * 5, y * 3) > 0.35 ? `rgba(${color},0.22)` : null;
      }
      let n = 0;
      for (const [dx, dy] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ] as const)
        if (road.has(tileIndex(state, x + dx, y + dy)) && x + dx >= 0 && y + dy >= 0) n++;
      return `rgba(${color},${n >= 3 ? 0.6 : 0.42})`;
    });
  }

  private drawObjects(state: GameState, rules: Rules, winter: boolean): void {
    const sharp = this.sharp;
    if (sharp) {
      this.paintRoads(state, rules, sharp);
      blurredOverlay(this.roadWear, state, 1, () => null);
    } else this.drawRoadWear(state, rules, winter);
    for (const band of [this.ground, ...this.staticBands.values()]) {
      for (const child of band.removeChildren()) child.destroy();
    }
    type SpriteRef = { key: string; size: number; south: Vec; pick: number };
    type Item = {
      depth: number;
      /** Image (clé, emprise, coin sud, variante), sinon dessin vectoriel. */
      sprite?: SpriteRef;
      draw: (g: Graphics) => void;
      /** Dessin ajouté par-dessus l'image (paniers du marché…). */
      extra?: (g: Graphics) => void;
    };
    const items: Item[] = [];
    const decor = (x: number, y: number, key: string, pick: number): SpriteRef => ({
      key,
      size: 1,
      south: southCorner(x, y, 1),
      pick,
    });

    const massif = new Set<number>();
    for (let y = 0; y < state.height; y++) {
      for (let x = 0; x < state.width; x++) {
        const t = state.terrain[tileIndex(state, x, y)];
        if (t === TERRAIN.Forest) {
          const a = hash2(x, y);
          const b = hash2(y, x);
          // Bosquets de bouleaux par endroits, sapins ailleurs.
          if (hash2(x >> 2, (y >> 2) + 101) > 0.62) {
            items.push({
              depth: depthAt(x + 0.5, y + 0.5),
              sprite: decor(x, y, "decor/birch", a),
              draw: (g) => {
                birch(g, x + 0.3 + a * 0.2, y + 0.4, 0.8 + b * 0.3, winter);
                if (b > 0.35) birch(g, x + 0.72, y + 0.7, 0.7 + a * 0.3, winter);
              },
            });
            continue;
          }
          // Sous-bois plus dense : un second sapin, plus petit, en arrière.
          if (b > 0.3) {
            const px = x + 0.2 + a * 0.25;
            const py = y + 0.2 + b * 0.2;
            const p = tileToWorld(px, py);
            items.push({
              depth: depthAt(px, py),
              sprite: {
                key: "decor/tree",
                size: 0.7,
                south: { x: p.x, y: p.y + 0.7 * (TILE_H / 2) },
                pick: b,
              },
              draw: () => {},
            });
          }
          items.push({
            depth: depthAt(x + 0.5, y + 0.5),
            sprite: decor(x, y, "decor/tree", a),
            draw: (g) => {
              pine(
                g,
                x + 0.3 + a * 0.2,
                y + 0.35,
                0.8 + b * 0.35,
                shade(PINE, 0.9 + a * 0.2),
                winter,
              );
              if (b > 0.4) pine(g, x + 0.7, y + 0.65 + a * 0.15, 0.7 + a * 0.3, PINE, winter);
            },
          });
        } else if (
          (t === TERRAIN.Grass || t === TERRAIN.Meadow) &&
          !state.occupancy[tileIndex(state, x, y)] &&
          !this.nearWater(state, x, y) &&
          detailAt(x, y) &&
          !forestNear(state, x, y)
        ) {
          // Petits détails : rochers, buissons, fleurs, troncs couchés.
          const kind = detailAt(x, y)!;
          const autumn = this.autumn;
          // Image peinte (ChatGPT) si elle existe, sinon petit dessin de secours.
          const key = {
            rock: "decor/pebbles",
            bush: "decor/bush",
            flowers: "decor/flowers",
            log: "decor/log",
          }[kind];
          // Au cœur d'un groupe : deux ou trois éléments par case, tailles variées.
          const count = hash2(x + 11, y + 5) < 0.35 ? 2 : 1;
          for (let k = 0; k < count; k++) {
            const px = x + 0.2 + hash2(x + k * 7, y) * 0.6;
            const py = y + 0.2 + hash2(y, x + k * 13) * 0.6;
            const p = tileToWorld(px, py);
            const size = (kind === "rock" ? 0.34 : 0.36) + hash2(x * 5 + k, y * 3) * 0.2;
            items.push({
              depth: depthAt(px, py),
              ...(this.sprites.has(key) && !(winter && kind === "flowers")
                ? {
                    sprite: {
                      key,
                      size,
                      south: { x: p.x, y: p.y + size * (TILE_H / 2) },
                      pick: hash2(y + 3 + k, x),
                    },
                  }
                : {}),
              draw: (g) => (k === 0 ? drawDetail(g, kind, x, y, winter, autumn) : undefined),
            });
          }
        } else if (
          t === TERRAIN.Grass &&
          !state.occupancy[tileIndex(state, x, y)] &&
          !isSlope(state, x, y) &&
          forestNear(state, x, y)
        ) {
          // Lisière progressive : quelques arbres isolés devant la forêt.
          const a = hash2(x + 7, y + 3);
          if (a > 0.62) {
            const px = x + 0.3 + hash2(y, x + 5) * 0.4;
            const py = y + 0.3 + a * 0.3;
            const p = tileToWorld(px, py);
            const size = 0.55 + (a - 0.62) * 0.8;
            items.push({
              depth: depthAt(px, py),
              sprite: {
                key: a > 0.85 ? "decor/birch" : "decor/tree",
                size,
                south: { x: p.x, y: p.y + size * (TILE_H / 2) },
                pick: a,
              },
              draw: () => {},
            });
          }
        } else if (t === TERRAIN.Stump) {
          items.push({
            depth: depthAt(x + 0.5, y + 0.5),
            sprite: decor(x, y, "decor/stump", hash2(x, y)),
            draw: (g) => stump(g, x + 0.5, y + 0.55, winter),
          });
        } else if (t === TERRAIN.Mountain) {
          if (massif.has(tileIndex(state, x, y))) continue;
          const a = hash2(x, y);
          // Massif : un bloc de 2 × 2 cases de montagne devient un seul grand pic.
          const block = [
            [x + 1, y],
            [x, y + 1],
            [x + 1, y + 1],
          ].every(
            ([bx, by]) =>
              bx! < state.width &&
              by! < state.height &&
              state.terrain[tileIndex(state, bx!, by!)] === TERRAIN.Mountain &&
              !massif.has(tileIndex(state, bx!, by!)),
          );
          if (block && this.sprites.has("decor/mountain")) {
            for (const [bx, by] of [
              [x, y],
              [x + 1, y],
              [x, y + 1],
              [x + 1, y + 1],
            ])
              massif.add(tileIndex(state, bx!, by!));
            items.push({
              depth: depthAt(x + 1, y + 1),
              sprite: { key: "decor/mountain", size: 2, south: southCorner(x, y, 2), pick: a },
              draw: (g) => mountain(g, x, y, 42 + a * 34, winter, a),
            });
            continue;
          }
          // Montagne isolée : piton rocheux une fois sur deux (si l'image existe).
          const single =
            a > 0.5 && this.sprites.has("decor/crag") ? "decor/crag" : "decor/mountain";
          items.push({
            depth: depthAt(x + 0.5, y + 0.5),
            sprite: decor(x, y, single, a),
            draw: (g) => mountain(g, x, y, 42 + a * 34, winter, a),
          });
        } else if (t === TERRAIN.Volcano) {
          items.push({
            depth: depthAt(x + 0.5, y + 0.5),
            sprite: decor(x, y, "decor/volcano", 0),
            draw: (g) => volcano(g, x, y),
          });
        } else if (t === TERRAIN.Rock) {
          const a = hash2(x, y);
          items.push({
            depth: depthAt(x + 0.5, y + 0.5),
            sprite: decor(x, y, "decor/rock", a),
            draw: (g) => boulder(g, x + 0.5, y + 0.55, 0.8 + a * 0.5, winter),
          });
        }
      }
    }
    // Ruines : tas de pierres et poutres (calcinées après un incendie).
    for (const r of state.ruins ?? []) {
      items.push({
        depth: depthAt(r.x + r.size / 2, r.y + r.size / 2),
        draw: (g) => ruins(g, r.x, r.y, r.size, r.burnt, winter),
      });
    }
    const env = { winter, houseId: rules.houseBuildingId, rules };
    const roads: Building[] = [];
    for (const b of state.buildings) {
      // Avenue en chantier : un simple chemin de terre jusqu'au pavage.
      if (b.type === rules.roadBuildingId || !isPaved(b, rules)) {
        roads.push(b);
        continue;
      }
      items.push({
        depth: depthAt(b.x + b.size / 2, b.y + b.size / 2),
        sprite: {
          key: this.faced(buildingKey(b, rules), b.rotation ?? 0),
          size: b.size,
          south: southCorner(b.x, b.y, b.size),
          pick: hash2(b.id, 7),
        },
        draw: (g) => drawBuilding(g, b, env),
        ...(b.type === "market" ? { extra: (g: Graphics) => marketBaskets(g, b, env) } : {}),
      });
    }

    // Routes : à plat, sous tout le reste.
    const roadG = new Graphics();
    this.ground.addChild(roadG);
    for (const b of roads) {
      const sprite = sharp
        ? null
        : this.sprites.make("building/road", 1, southCorner(b.x, b.y, 1), hash2(b.x, b.y), winter);
      if (sprite) this.ground.addChild(sprite);
      else if (!sharp) drawBuilding(roadG, b, env);
      if (b.roadblock) {
        items.push({
          depth: depthAt(b.x + 0.5, b.y + 0.5),
          draw: (g) =>
            roadblock(
              g,
              b.x,
              b.y,
              isRoadAt(state, rules, b.x + 1, b.y) || isRoadAt(state, rules, b.x - 1, b.y),
            ),
        });
      }
    }

    items.sort((a, b) => a.depth - b.depth);
    for (const item of items) {
      const band = this.staticBand(Math.floor(item.depth));
      const s = item.sprite;
      const sprite = s ? this.sprites.make(s.key, s.size, s.south, s.pick, winter) : null;
      if (sprite && this.autumn) {
        // Automne : bouleaux dorés, sapins un peu plus sombres.
        if (s!.key === "decor/birch") sprite.tint = 0xffb050;
        else if (s!.key === "decor/tree") sprite.tint = 0xd8d4b8;
      }
      if (sprite) {
        band.addChild(sprite);
        if (item.extra) item.extra(WorldRenderer.tailGraphics(band));
      } else {
        item.draw(WorldRenderer.tailGraphics(band));
      }
    }
  }

  // --- Animations -----------------------------------------------------------

  /** Nuages, brume, oiseaux, poissons, lumière du moment et feux la nuit. */
  private drawAmbience(state: GameState, rules: Rules, now: number): void {
    const light = daylight(now);
    const a = this.ambientLayer.clear();
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const [x, y] of [
      [0, 0],
      [state.width, 0],
      [0, state.height],
      [state.width, state.height],
    ] as const) {
      const p = tileToWorld(x, y);
      minX = Math.min(minX, p.x);
      maxX = Math.max(maxX, p.x);
      minY = Math.min(minY, p.y);
      maxY = Math.max(maxY, p.y);
    }
    drawCloudShadows(a, { x: minX, y: minY, w: maxX - minX, h: maxY - minY }, now);
    drawMist(a, this.waterTiles, now, light.mist);
    drawFish(a, this.waterTiles, now);
    drawGulls(a, this.waterTiles, now);
    // Nuit : les maisons habitées s'allument.
    if (light.night > 0) {
      for (const b of state.buildings) {
        if (!isHouse(b, rules) || b.residents <= 0) continue;
        const c = tileToWorld(b.x + b.size / 2, b.y + b.size / 2);
        const flicker = 0.85 + Math.sin(now / 180 + b.id) * 0.15;
        a.circle(c.x, c.y - 10, 22).fill({ color: 0xffa040, alpha: 0.16 * light.night * flicker });
        a.circle(c.x, c.y - 10, 7).fill({ color: 0xffd080, alpha: 0.5 * light.night * flicker });
      }
    }
    const l = this.lightLayer.clear();
    if (light.alpha > 0.005)
      l.rect(0, 0, this.app.screen.width, this.app.screen.height).fill({
        color: light.color,
        alpha: light.alpha,
      });
  }

  private drawFx(state: GameState, rules: Rules, now: number, alpha: number): void {
    const g = this.fxLayer.clear();

    // Cascades : un large rideau d'eau qui tombe des montagnes, écume et embruns.
    for (const [x, y] of this.waterfalls) {
      const c = tileToWorld(x + 0.5, y + 0.5);
      const H = 74;
      const Wd = 30;
      g.rect(c.x - Wd / 2, c.y - H, Wd, H).fill({ color: 0xcfe6ee, alpha: 0.45 });
      g.rect(c.x - Wd / 2 + 4, c.y - H, Wd - 8, H).fill({ color: 0xeaf6fa, alpha: 0.35 });
      for (let k = 0; k < 11; k++) {
        const phase = (now / 650 + k / 11 + hash2(x + k, y)) % 1;
        const sx = c.x - Wd / 2 + 2 + (k / 10) * (Wd - 4);
        g.moveTo(sx, c.y - H + phase * (H - 10))
          .lineTo(sx, c.y - H + 12 + phase * (H - 10))
          .stroke({ width: 2, color: 0xffffff, alpha: 0.8 });
      }
      // Bassin d'écume et nuage d'embruns au pied.
      g.ellipse(c.x, c.y, 26, 9).fill({ color: 0xffffff, alpha: 0.55 });
      for (let k = 0; k < 5; k++) {
        const phase = (now / 1800 + k / 5) % 1;
        g.circle(c.x + (k - 2) * 9, c.y - 4 - phase * 16, 6 + phase * 8).fill({
          color: 0xffffff,
          alpha: 0.28 * (1 - phase),
        });
      }
    }
    // Pillards : drakkars qui approchent, puis mêlée au débarquement.
    drawBattle(g, state, rules, now);
    drawSquad(g, state, now);
    // Volcans : panache de fumée et lueur du cratère.
    for (const [x, y] of this.volcanoes) {
      const top = tileToWorld(x + 0.5, y + 0.5);
      for (let k = 0; k < 5; k++) {
        const phase = (now / 3000 + k / 5) % 1;
        g.circle(top.x + phase * 14, top.y - 66 - phase * 50, 5 + phase * 10).fill({
          color: 0x5a5450,
          alpha: 0.55 * (1 - phase),
        });
      }
    }

    // Gibier et personnages : rangés dans la scène selon leur profondeur
    // (y du monde / demi-hauteur de tuile = x + y en tuiles).
    for (const band of this.walkerBands.values()) band.clear();
    const byId = new Map(state.buildings.map((b) => [b.id, b]));
    type Mover = { depth: number; draw: (g: Graphics) => void };
    const movers: Mover[] = [];
    const ticks = rules.nature?.animalTicksPerTile ?? 10;
    for (const a of state.animals) {
      const moving = !a.hunted && (a.x !== a.nx || a.y !== a.ny);
      const t = moving ? Math.min(1, (a.progress + alpha) / ticks) : 0;
      movers.push({
        depth: depthAt(a.x + 0.5 + (a.nx - a.x) * t, a.y + 0.5 + (a.ny - a.y) * t),
        draw: (g) => drawDeer(g, a, rules, alpha, now),
      });
    }
    for (const w of state.walkers) {
      const p = walkerPosition(w, rules, alpha);
      let depth = p.y / (TILE_H / 2);
      // Fermier dans son champ : devant sa propre ferme.
      const home = byId.get(w.home);
      if (
        home &&
        w.x >= home.x &&
        w.y >= home.y &&
        w.x < home.x + home.size &&
        w.y < home.y + home.size
      ) {
        depth = Math.max(depth, depthAt(home.x + home.size / 2, home.y + home.size / 2));
      }
      const job = jobOf(w, byId, rules);
      movers.push({ depth, draw: (g) => drawWalker(g, w, rules, alpha, now, job, state) });
    }
    movers.sort((a, b) => a.depth - b.depth);
    for (const m of movers) m.draw(this.walkerBand(Math.floor(m.depth)));

    // Fumées des maisons habitées.
    for (const b of state.buildings) {
      if (!isHouse(b, rules) || b.residents === 0) continue;
      // La cheminée suit l'orientation du bâtiment.
      const half = b.size / 2;
      const chimney = turn(
        b.x + b.size * 0.75,
        b.y + b.size * 0.45,
        b.rotation ?? 0,
        b.x + half,
        b.y + half,
      );
      const base = tileToWorld(chimney.x, chimney.y);
      const h = roofHeight(b, rules);
      for (let k = 0; k < 3; k++) {
        const phase = (now / 2600 + k / 3 + hash2(b.id, 3)) % 1;
        g.circle(base.x + phase * 8, base.y - h - phase * 26, 2 + phase * 4).fill({
          color: 0xd8d8d8,
          alpha: 0.5 * (1 - phase),
        });
      }
    }

    // Flammes : bâtiment proche de l'incendie (aucun veilleur n'est passé).
    for (const b of state.buildings) {
      if (b.risk < FIRE_WARNING) continue;
      const c = tileToWorld(b.x + b.size / 2, b.y + b.size / 2);
      const h = roofHeight(b, rules);
      for (let k = 0; k < 4; k++) {
        const phase = (now / 500 + k / 4 + hash2(b.id, k)) % 1;
        const dx = (k - 1.5) * 5;
        g.circle(c.x + dx, c.y - h * 0.6 - phase * 18, 5 * (1 - phase) + 1).fill({
          color: phase < 0.4 ? 0xffd040 : 0xe0502a,
          alpha: 0.85 * (1 - phase),
        });
      }
    }

    // Alertes : pas de chemin, grève, production perdue.
    const pulse = 0.6 + Math.sin(now / 250) * 0.4;
    for (const b of state.buildings) {
      if (b.type === rules.roadBuildingId) continue;
      const rule = getBuildingRule(rules, b.type);
      const noRoad = rule.needsRoad && !b.hasRoad;
      const lost = rule.production !== undefined && !b.delivering && b.hasRoad && b.workers > 0;
      if (!noRoad && !b.onStrike && !lost) continue;
      const c = tileToWorld(b.x + b.size / 2, b.y + b.size / 2);
      const y = c.y - roofHeight(b, rules) - 10;
      const color = b.onStrike ? 0x777777 : noRoad ? 0xd9534f : 0xe09a30;
      g.circle(c.x, y, 7)
        .fill({ color, alpha: pulse })
        .stroke({ width: 1.5, color: 0xffffff, alpha: pulse });
      g.rect(c.x - 1, y - 4, 2, 5).fill({ color: 0xffffff });
      g.rect(c.x - 1, y + 2.5, 2, 2).fill({ color: 0xffffff });
    }

    // Monstres.
    for (const m of state.monsters) {
      const rule = rules.monsters.find((r) => r.id === m.type);
      const c = tileToWorld(m.x + 0.5, m.y + 0.5);
      const bob = Math.sin(now / 180 + m.id) * 2;
      drawMonster(g, m.type, c.x, c.y + bob);
      if (rule) {
        const w = 28;
        g.rect(c.x - w / 2, c.y - 62, w, 4).fill({ color: 0x300000 });
        g.rect(c.x - w / 2, c.y - 62, (w * Math.max(0, m.hp)) / rule.hp, 4).fill({
          color: 0xd9534f,
        });
      }
    }

    // Dieux (promenade) et Loki (assaut).
    const T = rules.walkers.ticksPerTile;
    for (const a of state.avatars) {
      // Promenade : glisse de la case précédente à la case actuelle.
      const t = a.hostile ? 1 : Math.min(1, ((state.tick % T) + alpha) / T);
      const c = tileToWorld(a.px + (a.x - a.px) * t + 0.5, a.py + (a.y - a.py) * t + 0.5);
      drawGod(g, a.god, c.x, c.y + Math.sin(now / 250 + a.id) * 1.5, now, a.hostile);
      // Duel : éclairs entre les deux dieux.
      const foe =
        a.duelUntil !== undefined && !a.hostile
          ? state.avatars.find((x) => x.id === a.duelWith)
          : undefined;
      if (foe) {
        const f = tileToWorld(foe.x + 0.5, foe.y + 0.5);
        const flicker = Math.floor(now / 70) % 3;
        let px = c.x;
        let py = c.y - 30;
        for (let k = 1; k <= 5; k++) {
          const nx = c.x + ((f.x - c.x) * k) / 5 + (k < 5 ? (((k + flicker) % 2) * 2 - 1) * 8 : 0);
          const ny = c.y - 30 + ((f.y - c.y) * k) / 5;
          g.moveTo(px, py).lineTo(nx, ny).stroke({ width: 2.5, color: 0xfff6a0, alpha: 0.9 });
          px = nx;
          py = ny;
        }
      }
    }

    // Poteaux de la route d'entrée (bannière verte) et de sortie (bannière rouge).
    for (const [spot, color] of [
      [state.entry, 0x3f8f4f],
      [state.exit, 0xb5402e],
    ] as const) {
      if (!spot) continue;
      const c = tileToWorld(spot.x + 0.5, spot.y + 0.5);
      g.rect(c.x + 10, c.y - 34, 2.5, 34).fill({ color: 0x553820 });
      g.poly([c.x + 12.5, c.y - 34, c.x + 28, c.y - 29, c.x + 12.5, c.y - 23]).fill({ color });
    }

    // Héros présents (ceux en quête ne sont pas sur la carte).
    for (const h of state.heroes) {
      if (h.awayUntil > 0) continue;
      const c = tileToWorld(h.x + 0.5, h.y + 0.5);
      drawHero(g, h.id, c.x, c.y, now);
    }
  }

  private walkerBand(k: number): Graphics {
    let band = this.walkerBands.get(k);
    if (!band) {
      band = new Graphics();
      band.zIndex = k + 0.5;
      this.walkerBands.set(k, band);
      this.scene.addChild(band);
    }
    return band;
  }

  private drawOverlay(
    state: GameState,
    rules: Rules,
    preview: Preview | null,
    selected: Building | null,
  ): void {
    const g = this.overlayLayer.clear();
    drawViewMode(g, this.viewMode, state, rules);
    if (preview) {
      const color = preview.valid ? 0x6fbf73 : 0xd9534f;
      if (preview.radius)
        this.drawRange(g, preview.x, preview.y, preview.size, preview.radius, color);
      g.poly(footprint(preview.x, preview.y, preview.size))
        .fill({ color, alpha: 0.45 })
        .stroke({ width: 2, color });
      if (preview.rotation !== undefined) this.drawFront(g, preview);
    }
    if (selected) {
      const radius = actionRadius(rules, selected.type);
      if (radius) this.drawRange(g, selected.x, selected.y, selected.size, radius, 0xd9a441);
      g.poly(footprint(selected.x, selected.y, selected.size)).stroke({
        width: 3,
        color: 0xd9a441,
      });
    }
  }

  /** Flèche sur le côté de la façade (côté +y quand l'orientation vaut 0). */
  private drawFront(g: Graphics, p: Preview): void {
    const i = (2 + (p.rotation ?? 0)) % 4;
    const s = p.size;
    const corners: Array<[number, number]> = [
      [p.x, p.y],
      [p.x + s, p.y],
      [p.x + s, p.y + s],
      [p.x, p.y + s],
    ];
    const out: Array<[number, number]> = [
      [0, -1],
      [1, 0],
      [0, 1],
      [-1, 0],
    ];
    const [ax, ay] = corners[i]!;
    const [bx, by] = corners[(i + 1) % 4]!;
    const [ox, oy] = out[i]!;
    const mx = (ax + bx) / 2;
    const my = (ay + by) / 2;
    const ex = (bx - ax) / s;
    const ey = (by - ay) / s;
    const pts = [
      tileToWorld(mx - ex * 0.35, my - ey * 0.35),
      tileToWorld(mx + ex * 0.35, my + ey * 0.35),
      tileToWorld(mx + ox * 0.5, my + oy * 0.5),
    ];
    g.poly(pts.flatMap((q) => [q.x, q.y]))
      .fill({ color: 0xffe08a })
      .stroke({ width: 1.5, color: 0x3a2a10 });
  }

  private drawRange(
    g: Graphics,
    x: number,
    y: number,
    size: number,
    radius: number,
    color: number,
  ): void {
    const cx = x + size / 2;
    const cy = y + size / 2;
    g.poly(footprint(cx - radius, cy - radius, radius * 2))
      .fill({ color, alpha: 0.08 })
      .stroke({ width: 2, color, alpha: 0.6 });
  }

  private drawSnow(winter: boolean, now: number): void {
    const g = this.snowLayer.clear();
    if (!winter) return;
    const { width, height } = this.app.screen;
    for (const f of this.flakes) {
      const y = (f.y + now * 0.03 * f.speed) % (height + 20);
      const x =
        (f.x + Math.sin(now / 900 + f.drift * 5) * 12 + now * 0.008 * f.drift + width * 4) %
        (width + 20);
      g.circle(x, y, 1.2 + f.speed).fill({ color: 0xffffff, alpha: 0.75 });
    }
  }
}

/** Rayon d'action d'un type de bâtiment (service, entrepôt ou défense). */
export function actionRadius(rules: Rules, type: string): number | undefined {
  const rule = rules.buildings.find((b) => b.id === type);
  return rule?.service?.radius ?? rule?.defense?.radius;
}

function drawMonster(g: Graphics, type: string, x: number, y: number): void {
  g.ellipse(x, y, 14, 6).fill({ color: 0x000000, alpha: 0.3 });
  if (type === "nidhogg") {
    // Nidhogg, le dragon qui ronge les racines : ailes sombres, cou long.
    g.poly([x - 20, y - 20, x - 4, y - 38, x - 2, y - 18]).fill({ color: 0x2a2a3a });
    g.poly([x + 20, y - 20, x + 4, y - 38, x + 2, y - 18]).fill({ color: 0x2a2a3a });
    g.ellipse(x, y - 12, 14, 8).fill({ color: 0x3a4a3a });
    g.poly([x + 8, y - 16, x + 20, y - 30, x + 24, y - 26, x + 12, y - 12]).fill({
      color: 0x3a4a3a,
    });
    g.circle(x + 22, y - 29, 2).fill({ color: 0xff5020 });
    return;
  }
  if (type === "fire_giant" || type === "troll") {
    const fire = type === "fire_giant";
    const body = fire ? 0x8a2a1a : 0x6a7a4a;
    const s = fire ? 1.7 : 1.3;
    if (fire) g.ellipse(x, y - 30 * s, 16 * s, 26 * s).fill({ color: 0xff7020, alpha: 0.18 });
    g.rect(x - 7 * s, y - 8 * s, 5 * s, 9 * s).fill({ color: shade(body, 0.7) });
    g.rect(x + 2 * s, y - 8 * s, 5 * s, 9 * s).fill({ color: shade(body, 0.7) });
    g.roundRect(x - 10 * s, y - 28 * s, 20 * s, 21 * s, 6 * s).fill({ color: body });
    g.circle(x, y - 32 * s, 6 * s).fill({ color: shade(body, 1.15) });
    if (!fire) g.ellipse(x, y - 30 * s, 3 * s, 2 * s).fill({ color: shade(body, 0.8) });
    g.circle(x - 2 * s, y - 33 * s, 1.3 * s).fill({ color: fire ? 0xffe040 : 0xffd040 });
    g.circle(x + 2 * s, y - 33 * s, 1.3 * s).fill({ color: fire ? 0xffe040 : 0xffd040 });
    // Épée de flammes (Surt) ou gourdin (troll).
    g.rect(x + 10 * s, y - 30 * s, 3 * s, 24 * s).fill({ color: fire ? 0xffa030 : 0x5a4a30 });
    return;
  }
  if (type === "sea_serpent") {
    // Serpent de mer : anneaux écailleux et tête crêtée.
    for (let i = 0; i < 4; i++) {
      g.ellipse(x - 18 + i * 10, y - 6 - (i % 2) * 4, 7, 6).fill({
        color: i % 2 ? 0x2f6a5a : 0x3f7f6a,
      });
    }
    g.ellipse(x + 22, y - 18, 8, 6).fill({ color: 0x2f6a5a });
    g.poly([x + 18, y - 23, x + 22, y - 32, x + 26, y - 23]).fill({ color: 0xb8322a });
    g.circle(x + 25, y - 19, 1.8).fill({ color: 0xffe040 });
    return;
  }
  if (type === "fenrir_wolf") {
    g.ellipse(x, y - 12, 16, 8).fill({ color: 0x3a3a40 });
    g.poly([x + 10, y - 16, x + 24, y - 22, x + 22, y - 10]).fill({ color: 0x3a3a40 });
    g.poly([x + 14, y - 22, x + 16, y - 30, x + 19, y - 21]).fill({ color: 0x2a2a30 });
    g.circle(x + 19, y - 18, 1.8).fill({ color: 0xff3020 });
    for (const dx of [-10, -4, 6, 11]) g.rect(x + dx, y - 6, 3, 7).fill({ color: 0x2a2a30 });
    return;
  }
  const giant = type === "frost_giant";
  const body = giant ? 0x9fc4dc : 0x4a5a48;
  const s = giant ? 1.5 : 1;
  g.rect(x - 7 * s, y - 8 * s, 5 * s, 9 * s).fill({ color: shade(body, 0.7) });
  g.rect(x + 2 * s, y - 8 * s, 5 * s, 9 * s).fill({ color: shade(body, 0.7) });
  g.roundRect(x - 9 * s, y - 28 * s, 18 * s, 21 * s, 4 * s).fill({ color: body });
  g.circle(x, y - 33 * s, 6 * s).fill({ color: shade(body, 1.1) });
  g.circle(x - 2 * s, y - 34 * s, 1.3 * s).fill({ color: giant ? 0x2050ff : 0x90ff60 });
  g.circle(x + 2 * s, y - 34 * s, 1.3 * s).fill({ color: giant ? 0x2050ff : 0x90ff60 });
  g.rect(x + 9 * s, y - 26 * s, 3 * s, 20 * s).fill({ color: giant ? 0xcfe6f2 : 0x6a5a40 });
}

function isRoadAt(state: GameState, rules: Rules, x: number, y: number): boolean {
  return buildingAt(state, x, y)?.type === rules.roadBuildingId;
}
