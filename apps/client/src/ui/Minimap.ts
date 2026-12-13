/**
 * Mini-carte (en losange, comme la vue) : terrain, routes, bâtiments, monstres
 * et cadre de la vue. Toucher ou glisser recentre la caméra.
 */

import { TERRAIN, dateFromTick, isHouse, isWinterMonth, tileIndex, isRoadType } from "@odin/core";
import { SNOW_VISUALS } from "../render/WorldRenderer";
import type { GameState, Rules } from "@odin/core";
import { fromView, toView, viewRotation } from "../render/iso";
import type { Vec } from "../render/iso";
import type { PaintedMap } from "../render/paintedMap";

const SUMMER = [
  "#6f9a4e",
  "#2f6f9f",
  "#2f5226",
  "#80876a",
  "#6f9a4e",
  "#7fa65a",
  "#8a8a86",
  "#5a4038",
];
const WINTER = [
  "#dfe7ec",
  "#5f8fae",
  "#b9c6cc",
  "#aab3b7",
  "#dfe7ec",
  "#e6edf0",
  "#c8d0d4",
  "#6a5a54",
];

export interface MinimapView {
  /** Tuiles aux quatre coins de l'écran. */
  corners(): Vec[];
  centerOn(x: number, y: number): void;
}

export class Minimap {
  readonly canvas = document.createElement("canvas");
  private readonly base = document.createElement("canvas");
  private baseKey = "";
  private width = 64;
  private height = 64;
  private scale = 1;

  constructor(private readonly view: MinimapView) {
    this.canvas.className = "minimap";
    const move = (e: PointerEvent): void => {
      const r = this.canvas.getBoundingClientRect();
      const px = ((e.clientX - r.left) / r.width) * this.canvas.width;
      const py = ((e.clientY - r.top) / r.height) * this.canvas.height;
      const a = (px - this.canvas.width / 2) / this.scale;
      const b = (2 * py) / this.scale;
      const t = fromView((a + b) / 2, (b - a) / 2);
      this.view.centerOn(t.x, t.y);
    };
    this.canvas.addEventListener("pointerdown", (e) => {
      this.canvas.setPointerCapture(e.pointerId);
      move(e);
    });
    this.canvas.addEventListener("pointermove", (e) => {
      if (this.canvas.hasPointerCapture(e.pointerId)) move(e);
    });
  }

  private point(tx: number, ty: number): [number, number] {
    const { x, y } = toView(tx, ty);
    return [(x - y) * this.scale + this.canvas.width / 2, ((x + y) * this.scale) / 2];
  }

  /** Carte peinte (sol d'un seul tenant), reprise en réduction. */
  private painted: PaintedMap | null = null;

  update(state: GameState, rules: Rules, painted: PaintedMap | null = null): void {
    if (painted !== this.painted) {
      this.painted = painted;
      this.baseKey = "";
    }
    const w = this.canvas.clientWidth;
    if (w === 0) return;
    const dpr = Math.min(window.devicePixelRatio, 2);
    const cw = Math.round(w * dpr);
    const ch = Math.round(cw / 2);
    if (this.canvas.width !== cw || this.width !== state.width) {
      this.canvas.width = this.base.width = cw;
      this.canvas.height = this.base.height = ch;
      this.width = state.width;
      this.height = state.height;
      this.baseKey = "";
    }
    this.scale = cw / (this.width + this.height);
    const winter = SNOW_VISUALS && isWinterMonth(rules, dateFromTick(state.tick, rules).month);
    const key = `${state.seed}:${state.revision}:${winter}:${Math.floor(state.tick / 200)}:${viewRotation()}`;
    if (key !== this.baseKey) {
      this.baseKey = key;
      this.drawBase(state, rules, winter);
    }
    const ctx = this.canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(this.base, 0, 0);
    for (const m of state.monsters) {
      const [px, py] = this.point(m.x + 0.5, m.y + 0.5);
      ctx.fillStyle = "#ff3020";
      ctx.beginPath();
      ctx.arc(px, py, 3 * dpr, 0, Math.PI * 2);
      ctx.fill();
    }
    const corners = this.view.corners();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.5 * dpr;
    ctx.beginPath();
    corners.forEach((c, i) => {
      const [px, py] = this.point(c.x, c.y);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.closePath();
    ctx.stroke();
  }

  private drawBase(state: GameState, rules: Rules, winter: boolean): void {
    const ctx = this.base.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, this.base.width, this.base.height);
    const colors = winter ? WINTER : SUMMER;
    const s = this.scale;
    const tile = (x: number, y: number, color: string): void => {
      const [px, cy] = this.point(x + 0.5, y + 0.5);
      const py = cy - s / 2;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + s, py + s / 2);
      ctx.lineTo(px, py + s);
      ctx.lineTo(px - s, py + s / 2);
      ctx.closePath();
      ctx.fill();
    };
    for (let y = 0; y < state.height; y++) {
      for (let x = 0; x < state.width; x++) {
        const t = state.terrain[tileIndex(state, x, y)] ?? TERRAIN.Grass;
        tile(x, y, colors[t] ?? colors[0]!);
      }
    }
    const p = this.painted;
    if (p) {
      // Le sol peint de la grande carte, en réduction (monde → mini-carte).
      const k = s / 32;
      ctx.save();
      ctx.setTransform(k, 0, 0, k, this.base.width / 2, 0);
      ctx.drawImage(p.canvas, p.x, p.y, p.canvas.width / p.scale, p.canvas.height / p.scale);
      ctx.restore();
      // Forêts et montagnes par-dessus, en touches légères.
      ctx.globalAlpha = 0.55;
      for (let y = 0; y < state.height; y++)
        for (let x = 0; x < state.width; x++) {
          const t = state.terrain[tileIndex(state, x, y)];
          if (t === TERRAIN.Forest || t === TERRAIN.Mountain || t === TERRAIN.Volcano)
            tile(x, y, colors[t] ?? colors[0]!);
        }
      ctx.globalAlpha = 1;
    }
    for (const b of state.buildings) {
      const color = isRoadType(rules, b.type)
        ? "#c8b48a"
        : isHouse(b, rules)
          ? "#e0a040"
          : "#b0402a";
      for (let dy = 0; dy < b.size; dy++)
        for (let dx = 0; dx < b.size; dx++) tile(b.x + dx, b.y + dy, color);
    }
  }
}
