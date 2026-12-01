/**
 * Dessin des personnages (porteurs, marchandes, prêtres, colons…).
 * Leur position est interpolée entre deux cases pour un mouvement fluide,
 * quelle que soit la vitesse du jeu.
 */

import type { Graphics } from "pixi.js";
import type { Rules, Walker } from "@odin/core";
import { tileToWorld } from "./iso";
import { RESOURCE_COLORS, shade } from "./palette";

interface Look {
  body: number;
  head?: number;
  /** Accessoire porté (panier, bâton, lyre…). */
  item?: number;
  hat?: number;
}

const SKIN = 0xe3b98f;

const SERVICE_LOOKS: Record<string, Look> = {
  market: { body: 0xb5402e, item: 0xd9b45a },
  health: { body: 0x4f8a4a, item: 0xc96fb0 },
  leisure: { body: 0x2f5a8a, item: 0xd9a441 },
  faith: { body: 0xe8e2d4, hat: 0x6a4a8a },
};

function lookFor(w: Walker): Look {
  switch (w.kind) {
    case "carrier":
      return { body: 0x5f7f8f };
    case "service":
      return SERVICE_LOOKS[w.service ?? ""] ?? { body: 0x888888 };
    case "recruiter":
      return { body: 0x5a5a6a, hat: 0x2a2a30 };
    case "settler":
      return { body: 0x8a7a50, item: 0xa88b62 };
    case "emigrant":
      return { body: 0x707070, item: 0x6a6a6a };
  }
}

/** Position du personnage dans le monde (pieds), `alpha` = fraction du tick en cours. */
export function walkerPosition(
  w: Walker,
  rules: Rules,
  alpha: number,
): { x: number; y: number; moving: boolean } {
  const moving = w.x !== w.nx || w.y !== w.ny;
  const t = moving ? Math.min(1, (w.progress + alpha) / rules.walkers.ticksPerTile) : 0;
  const p = tileToWorld(w.x + 0.5 + (w.nx - w.x) * t, w.y + 0.5 + (w.ny - w.y) * t);
  return { x: p.x, y: p.y, moving };
}

/** Taille des personnages par rapport au dessin de base. */
const S = 1.8;

export function drawWalker(g: Graphics, w: Walker, rules: Rules, alpha: number, now: number): void {
  const { x, y, moving } = walkerPosition(w, rules, alpha);
  const look = lookFor(w);
  const phase = now / 110 + w.id;
  const stride = moving ? Math.sin(phase) * 2 : 0;
  const bob = moving ? Math.abs(Math.sin(phase)) : 0;
  const X = (dx: number): number => x + dx * S;
  const Y = (dy: number): number => y + (dy - bob) * S;

  g.ellipse(x, y, 4.5 * S, 2 * S).fill({ color: 0x000000, alpha: 0.22 });
  // Jambes qui alternent.
  g.rect(X(-2 + stride * 0.5), y - 5 * S, 1.6 * S, 5 * S).fill({ color: 0x3a2a1e });
  g.rect(X(0.6 - stride * 0.5), y - 5 * S, 1.6 * S, 5 * S).fill({ color: 0x3a2a1e });
  // Corps et tête.
  g.roundRect(X(-3), Y(-12), 6 * S, 8 * S, 2 * S).fill({ color: look.body });
  g.rect(X(-3), Y(-7), 6 * S, 1 * S).fill({ color: shade(look.body, 0.7) });
  g.circle(x, Y(-14.5), 2.4 * S).fill({ color: look.head ?? SKIN });
  if (look.hat) g.rect(X(-2.6), Y(-17.5), 5.2 * S, 1.8 * S).fill({ color: look.hat });

  if (w.kind === "carrier" && w.amount > 0 && w.resource) {
    // Charge sur le dos, couleur de la ressource.
    const color = RESOURCE_COLORS[w.resource] ?? 0xffffff;
    g.roundRect(X(-1), Y(-18), 7 * S, 6 * S, S)
      .fill({ color })
      .stroke({ width: 1, color: shade(color, 0.6) });
  } else if (w.kind === "settler" || w.kind === "emigrant") {
    // Baluchon d'autant plus gros que le groupe est nombreux.
    const size = 3 + Math.min(4, w.amount / 2);
    g.circle(X(3.5), Y(-12), size * S).fill({ color: look.item ?? 0xa88b62 });
  } else if (look.item) {
    g.circle(X(3.5), Y(-8), 2 * S).fill({ color: look.item });
  }
}
