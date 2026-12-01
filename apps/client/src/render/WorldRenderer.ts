/**
 * Rendu de la carte avec PixiJS (WebGL/WebGPU) : terrain, bâtiments, aperçu.
 * Ne modifie jamais l'état : il ne fait que le dessiner.
 */

import { Application, Container, Graphics } from "pixi.js";
import { tileIndex } from "@odin/core";
import type { Building, GameState, Rules } from "@odin/core";
import { TILE_H, footprint, tileToWorld, worldToTile } from "./iso";
import type { Vec } from "./iso";
import { TERRAIN_COLORS, lookFor, shade } from "./palette";

export interface Preview {
  x: number;
  y: number;
  size: number;
  valid: boolean;
}

export class WorldRenderer {
  readonly app = new Application();
  readonly world = new Container();
  private readonly terrainLayer = new Graphics();
  private readonly buildingLayer = new Graphics();
  private readonly overlayLayer = new Graphics();
  private drawnRevision = -1;
  private drawnDay = -1;
  private drawnTerrainFor: GameState | null = null;

  async init(host: HTMLElement): Promise<void> {
    await this.app.init({
      resizeTo: host,
      background: 0x14202b,
      antialias: true,
      autoDensity: true,
      resolution: window.devicePixelRatio,
    });
    host.appendChild(this.app.canvas);
    this.world.addChild(this.terrainLayer, this.buildingLayer, this.overlayLayer);
    this.app.stage.addChild(this.world);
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
    if (this.drawnTerrainFor !== state) {
      this.drawTerrain(state);
      this.drawnTerrainFor = state;
      this.drawnRevision = -1;
    }
    const day = Math.floor(state.tick / rules.time.ticksPerDay);
    if (state.revision !== this.drawnRevision || day !== this.drawnDay) {
      this.drawBuildings(state, rules);
      this.drawnRevision = state.revision;
      this.drawnDay = day;
    }
    this.drawOverlay(preview, selected);
  }

  private drawTerrain(state: GameState): void {
    const g = this.terrainLayer.clear();
    for (let y = 0; y < state.height; y++) {
      for (let x = 0; x < state.width; x++) {
        const t = state.terrain[tileIndex(state, x, y)] ?? 0;
        const base = TERRAIN_COLORS[t];
        // Légère variation en damier pour lire la grille.
        const color = (x + y) % 2 === 0 ? base : shade(base, 0.94);
        g.poly(footprint(x, y, 1)).fill({ color });
      }
    }
  }

  private drawBuildings(state: GameState, rules: Rules): void {
    const g = this.buildingLayer.clear();
    // Peintre : du fond (x + y petit) vers l'avant.
    const sorted = [...state.buildings].sort(
      (a, b) => a.x + a.y + a.size * 2 - (b.x + b.y + b.size * 2),
    );
    for (const b of sorted) {
      const look = lookFor(b.type, b.level, rules.houseBuildingId);
      if (b.type === rules.roadBuildingId) {
        g.poly(footprint(b.x, b.y, 1)).fill({ color: look.color });
        continue;
      }
      const inset = 0.1;
      const x = b.x + inset;
      const y = b.y + inset;
      const size = b.size - inset * 2;
      const height = b.type === rules.houseBuildingId && b.residents === 0 ? 3 : look.height;
      const base = footprint(x, y, size);
      const top = footprint(x, y, size, height);
      const color = b.onStrike ? 0x555555 : look.color;
      // Faces : gauche (sud-ouest) et droite (sud-est), puis toit.
      g.poly([base[6]!, base[7]!, base[4]!, base[5]!, top[4]!, top[5]!, top[6]!, top[7]!]).fill({
        color: shade(color, 0.7),
      });
      g.poly([base[4]!, base[5]!, base[2]!, base[3]!, top[2]!, top[3]!, top[4]!, top[5]!]).fill({
        color: shade(color, 0.85),
      });
      g.poly(top)
        .fill({ color })
        .stroke({ width: 1, color: shade(color, 0.6), alpha: 0.8 });
      if (!b.hasRoad) {
        const c = tileToWorld(b.x + b.size / 2, b.y + b.size / 2);
        g.circle(c.x, c.y - height - TILE_H / 2, 5).fill({ color: 0xd9534f });
      }
    }
  }

  private drawOverlay(preview: Preview | null, selected: Building | null): void {
    const g = this.overlayLayer.clear();
    if (preview) {
      const color = preview.valid ? 0x6fbf73 : 0xd9534f;
      g.poly(footprint(preview.x, preview.y, preview.size))
        .fill({ color, alpha: 0.45 })
        .stroke({ width: 2, color });
    }
    if (selected) {
      g.poly(footprint(selected.x, selected.y, selected.size)).stroke({
        width: 3,
        color: 0xd9a441,
      });
    }
  }
}
