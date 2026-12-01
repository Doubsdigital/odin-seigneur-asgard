/**
 * Souris et tactile unifiés (Pointer Events) :
 * - glisser = déplacer la carte (ou tracer des routes avec l'outil chemin) ;
 * - toucher/clic = action de l'outil ;
 * - molette ou pincement à deux doigts = zoom ;
 * - clic droit / molette enfoncée = déplacer la carte quel que soit l'outil.
 */

import type { WorldRenderer } from "../render/WorldRenderer";
import type { Vec } from "../render/iso";

export interface PointerHandlers {
  onHover(tile: Vec | null): void;
  onTap(tile: Vec): void;
  /** Tracé continu (routes) : appelé pour chaque nouvelle tuile survolée. */
  onPaint(tile: Vec): void;
  isPaintTool(): boolean;
}

type Mode = "idle" | "press" | "pan" | "paint" | "pinch";

const DRAG_THRESHOLD = 6;
const MIN_ZOOM = 0.35;
const MAX_ZOOM = 2.5;

export class PointerController {
  private pointers = new Map<number, Vec>();
  private mode: Mode = "idle";
  private pressStart: Vec = { x: 0, y: 0 };
  private lastPaint: Vec | null = null;
  private pinchDistance = 0;

  constructor(
    private readonly renderer: WorldRenderer,
    private readonly handlers: PointerHandlers,
  ) {
    const canvas = renderer.app.canvas;
    canvas.addEventListener("pointerdown", this.down);
    canvas.addEventListener("pointermove", this.move);
    canvas.addEventListener("pointerup", this.up);
    canvas.addEventListener("pointercancel", this.up);
    canvas.addEventListener("pointerleave", () => this.handlers.onHover(null));
    canvas.addEventListener("wheel", this.wheel, { passive: false });
    canvas.addEventListener("contextmenu", (e) => e.preventDefault());
  }

  private local(e: PointerEvent | WheelEvent): Vec {
    const rect = this.renderer.app.canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  private down = (e: PointerEvent): void => {
    this.renderer.app.canvas.setPointerCapture(e.pointerId);
    const p = this.local(e);
    this.pointers.set(e.pointerId, p);

    if (this.pointers.size === 2) {
      this.mode = "pinch";
      this.pinchDistance = this.currentPinchDistance();
      return;
    }
    if (e.button === 1 || e.button === 2) {
      this.mode = "pan";
    } else if (this.handlers.isPaintTool()) {
      this.mode = "paint";
      this.lastPaint = null;
      this.paintAt(p);
    } else {
      this.mode = "press";
      this.pressStart = p;
    }
  };

  private move = (e: PointerEvent): void => {
    const p = this.local(e);
    const previous = this.pointers.get(e.pointerId);
    if (previous) this.pointers.set(e.pointerId, p);

    this.handlers.onHover(this.renderer.screenToTile(p.x, p.y));
    if (!previous) return;

    switch (this.mode) {
      case "press":
        if (Math.hypot(p.x - this.pressStart.x, p.y - this.pressStart.y) > DRAG_THRESHOLD)
          this.mode = "pan";
        break;
      case "pan":
        this.renderer.world.x += p.x - previous.x;
        this.renderer.world.y += p.y - previous.y;
        break;
      case "paint":
        this.paintAt(p);
        break;
      case "pinch": {
        const distance = this.currentPinchDistance();
        if (this.pinchDistance > 0) this.zoomAt(this.pinchCenter(), distance / this.pinchDistance);
        this.pinchDistance = distance;
        break;
      }
      case "idle":
        break;
    }
  };

  private up = (e: PointerEvent): void => {
    if (this.mode === "press")
      this.handlers.onTap(this.renderer.screenToTile(this.pressStart.x, this.pressStart.y));
    this.pointers.delete(e.pointerId);
    this.mode = this.pointers.size > 0 && this.mode === "pinch" ? "pan" : "idle";
  };

  private wheel = (e: WheelEvent): void => {
    e.preventDefault();
    this.zoomAt(this.local(e), e.deltaY < 0 ? 1.1 : 1 / 1.1);
  };

  /**
   * Trace jusqu'à la tuile sous le pointeur en comblant les trous laissés par
   * un geste rapide (chemin 4-connexe : les routes restent reliées).
   */
  private paintAt(p: Vec): void {
    const target = this.renderer.screenToTile(p.x, p.y);
    let current = this.lastPaint;
    if (!current) {
      this.lastPaint = target;
      this.handlers.onPaint(target);
      return;
    }
    while (current.x !== target.x || current.y !== target.y) {
      const dx: number = target.x - current.x;
      const dy: number = target.y - current.y;
      current =
        Math.abs(dx) >= Math.abs(dy)
          ? { x: current.x + Math.sign(dx), y: current.y }
          : { x: current.x, y: current.y + Math.sign(dy) };
      this.handlers.onPaint(current);
    }
    this.lastPaint = current;
  }

  private zoomAt(screen: Vec, factor: number): void {
    const world = this.renderer.world;
    const current = world.scale.x;
    const next = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, current * factor));
    const ratio = next / current;
    world.x = screen.x - (screen.x - world.x) * ratio;
    world.y = screen.y - (screen.y - world.y) * ratio;
    world.scale.set(next);
  }

  private currentPinchDistance(): number {
    const [a, b] = [...this.pointers.values()];
    return a && b ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
  }

  private pinchCenter(): Vec {
    const [a, b] = [...this.pointers.values()];
    return a && b ? { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } : { x: 0, y: 0 };
  }
}
