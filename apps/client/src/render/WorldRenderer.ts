/**
 * Rendu de la carte avec PixiJS : terrain, décor, bâtiments, animations.
 * Ne modifie jamais l'état : il ne fait que le dessiner.
 *
 * Couches (du fond vers l'avant) :
 *   terrain (redessiné au changement de saison) → objets triés en profondeur
 *   (arbres, rochers, bâtiments ; redessinés quand la cité change) → effets
 *   animés à chaque image (porteurs, fumées, monstres, alertes) → aperçu et
 *   sélection → neige (en coordonnées écran).
 */

import { Application, Container, Graphics } from "pixi.js";
import {
  TERRAIN,
  dateFromTick,
  getBuildingRule,
  isWinterMonth,
  terrainAt,
  tileIndex,
} from "@odin/core";
import type { Building, GameState, Rules } from "@odin/core";
import { drawBuilding, roofHeight } from "./buildings";
import { footprint, tileToWorld, worldToTile } from "./iso";
import type { Vec } from "./iso";
import { PINE, RESOURCE_COLORS, SAND, SUMMER, WINTER, hash2, mix, shade } from "./palette";
import { boulder, pine } from "./shapes";

export interface Preview {
  x: number;
  y: number;
  size: number;
  valid: boolean;
  /** Rayon d'action du bâtiment (service, entrepôt, défense), s'il en a un. */
  radius?: number;
}

interface Route {
  from: Vec;
  to: Vec;
  color: number;
  phase: number;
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
  private readonly terrainLayer = new Graphics();
  private readonly objectLayer = new Graphics();
  private readonly fxLayer = new Graphics();
  private readonly overlayLayer = new Graphics();
  private readonly snowLayer = new Graphics();
  private drawnTerrainKey = "";
  private drawnObjectsKey = "";
  private routes: Route[] = [];
  private flakes: Flake[] = [];

  async init(host: HTMLElement): Promise<void> {
    await this.app.init({
      resizeTo: host,
      background: 0x14202b,
      antialias: true,
      autoDensity: true,
      resolution: Math.min(window.devicePixelRatio, 2),
    });
    host.appendChild(this.app.canvas);
    this.world.addChild(this.terrainLayer, this.objectLayer, this.fxLayer, this.overlayLayer);
    this.app.stage.addChild(this.world, this.snowLayer);
    this.flakes = Array.from({ length: 140 }, (_, i) => ({
      x: hash2(i, 1) * 2000,
      y: hash2(i, 2) * 1200,
      speed: 0.4 + hash2(i, 3) * 0.8,
      drift: hash2(i, 4) * 2 - 1,
    }));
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

  render(state: GameState, rules: Rules, preview: Preview | null, selected: Building | null): void {
    const date = dateFromTick(state.tick, rules);
    const winter = isWinterMonth(rules, date.month);

    const terrainKey = `${state.seed}:${state.width}:${winter}`;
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
    this.drawFx(state, rules, now);
    this.drawOverlay(rules, preview, selected);
    this.drawSnow(winter, now);
  }

  // --- Terrain --------------------------------------------------------------

  private drawTerrain(state: GameState, winter: boolean): void {
    const g = this.terrainLayer.clear();
    const palette = winter ? WINTER : SUMMER;
    for (let y = 0; y < state.height; y++) {
      for (let x = 0; x < state.width; x++) {
        const t = state.terrain[tileIndex(state, x, y)] ?? TERRAIN.Grass;
        let color = palette[t];
        if (t === TERRAIN.Grass && !winter && this.nearWater(state, x, y)) color = SAND;
        const n = hash2(x, y);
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
  }

  private nearWater(state: GameState, x: number, y: number): boolean {
    return (
      terrainAt(state, x + 1, y) === TERRAIN.Water ||
      terrainAt(state, x - 1, y) === TERRAIN.Water ||
      terrainAt(state, x, y + 1) === TERRAIN.Water ||
      terrainAt(state, x, y - 1) === TERRAIN.Water
    );
  }

  // --- Décor et bâtiments -------------------------------------------------

  private drawObjects(state: GameState, rules: Rules, winter: boolean): void {
    const g = this.objectLayer.clear();
    type Item = { depth: number; draw: () => void };
    const items: Item[] = [];

    for (let y = 0; y < state.height; y++) {
      for (let x = 0; x < state.width; x++) {
        const t = state.terrain[tileIndex(state, x, y)];
        if (t === TERRAIN.Forest) {
          const a = hash2(x, y);
          const b = hash2(y, x);
          items.push({
            depth: x + y + 1,
            draw: () => {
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
        } else if (t === TERRAIN.Rock) {
          const a = hash2(x, y);
          items.push({
            depth: x + y + 1,
            draw: () => boulder(g, x + 0.5, y + 0.55, 0.8 + a * 0.5, winter),
          });
        }
      }
    }
    const env = { winter, houseId: rules.houseBuildingId };
    for (const b of state.buildings) {
      items.push({
        depth: b.x + b.y + b.size * 2 - (b.type === rules.roadBuildingId ? 100 : 0),
        draw: () => drawBuilding(g, b, env),
      });
    }
    items.sort((a, b) => a.depth - b.depth);
    for (const item of items) item.draw();

    this.routes = this.computeRoutes(state, rules, winter);
  }

  /** Trajets des porteurs : de chaque producteur actif vers l'entrepôt le plus proche. */
  private computeRoutes(state: GameState, rules: Rules, winter: boolean): Route[] {
    const routes: Route[] = [];
    for (const b of state.buildings) {
      const production = getBuildingRule(rules, b.type).production;
      if (!production || !b.delivering || b.workers === 0 || b.onStrike) continue;
      if (winter && production.winterPercent === 0) continue;
      let best: Building | null = null;
      let bestDistance = Infinity;
      for (const s of state.buildings) {
        const storage = getBuildingRule(rules, s.type).storage;
        if (!storage?.resources.includes(production.resource)) continue;
        const d = Math.abs(s.x - b.x) + Math.abs(s.y - b.y);
        if (d < bestDistance) {
          best = s;
          bestDistance = d;
        }
      }
      if (!best) continue;
      routes.push({
        from: { x: b.x + b.size / 2, y: b.y + b.size / 2 },
        to: { x: best.x + best.size / 2, y: best.y + best.size / 2 },
        color: RESOURCE_COLORS[production.resource] ?? 0xffffff,
        phase: hash2(b.id, 7),
      });
    }
    return routes;
  }

  // --- Animations -----------------------------------------------------------

  private drawFx(state: GameState, rules: Rules, now: number): void {
    const g = this.fxLayer.clear();

    // Porteurs : silhouettes qui font l'aller-retour avec leur charge.
    for (const r of this.routes) {
      const length = Math.max(1, Math.hypot(r.to.x - r.from.x, r.to.y - r.from.y));
      const cycle = (now / (900 * length) + r.phase) % 1;
      const t = cycle < 0.5 ? cycle * 2 : 2 - cycle * 2;
      const p = tileToWorld(r.from.x + (r.to.x - r.from.x) * t, r.from.y + (r.to.y - r.from.y) * t);
      const bob = Math.abs(Math.sin(now / 120 + r.phase * 10)) * 1.5;
      g.ellipse(p.x, p.y, 4, 2).fill({ color: 0x000000, alpha: 0.2 });
      g.rect(p.x - 1.5, p.y - 9 - bob, 3, 7).fill({ color: 0x5a4632 });
      g.circle(p.x, p.y - 11 - bob, 2).fill({ color: 0xe0b890 });
      if (cycle < 0.5) g.rect(p.x + 1, p.y - 12 - bob, 4, 4).fill({ color: r.color });
    }

    // Fumées des maisons habitées.
    for (const b of state.buildings) {
      if (b.type !== rules.houseBuildingId || b.residents === 0) continue;
      const base = tileToWorld(b.x + b.size * 0.75, b.y + b.size * 0.45);
      const h = roofHeight(b, rules.houseBuildingId);
      for (let k = 0; k < 3; k++) {
        const phase = (now / 2600 + k / 3 + hash2(b.id, 3)) % 1;
        g.circle(base.x + phase * 8, base.y - h - phase * 26, 2 + phase * 4).fill({
          color: 0xd8d8d8,
          alpha: 0.5 * (1 - phase),
        });
      }
    }

    // Alertes : pas de chemin, grève, production perdue.
    const pulse = 0.6 + Math.sin(now / 250) * 0.4;
    for (const b of state.buildings) {
      if (b.type === rules.roadBuildingId) continue;
      const rule = getBuildingRule(rules, b.type);
      const noRoad = rule.needsRoad && !b.hasRoad;
      const lost = rule.production !== undefined && !b.delivering && b.hasRoad;
      if (!noRoad && !b.onStrike && !lost) continue;
      const c = tileToWorld(b.x + b.size / 2, b.y + b.size / 2);
      const y = c.y - roofHeight(b, rules.houseBuildingId) - 10;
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
  }

  private drawOverlay(rules: Rules, preview: Preview | null, selected: Building | null): void {
    const g = this.overlayLayer.clear();
    if (preview) {
      const color = preview.valid ? 0x6fbf73 : 0xd9534f;
      if (preview.radius)
        this.drawRange(g, preview.x, preview.y, preview.size, preview.radius, color);
      g.poly(footprint(preview.x, preview.y, preview.size))
        .fill({ color, alpha: 0.45 })
        .stroke({ width: 2, color });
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
  return rule?.service?.radius ?? rule?.storage?.radius ?? rule?.defense?.radius;
}

function drawMonster(g: Graphics, type: string, x: number, y: number): void {
  g.ellipse(x, y, 14, 6).fill({ color: 0x000000, alpha: 0.3 });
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
