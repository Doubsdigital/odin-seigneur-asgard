/**
 * Dessin des personnages (ouvriers, porteurs, marchandes, prêtres, colons…) et
 * du gibier. Les positions sont interpolées entre deux cases pour un mouvement
 * fluide, quelle que soit la vitesse du jeu.
 *
 * Chaque métier se reconnaît : bûcheron à la hache, chasseur à l'arc, pêcheur
 * à la canne, carrier au pic, fermier au chapeau de paille. Au travail, l'outil
 * s'anime ; au retour, l'ouvrier porte sa charge (rondin, cerf, poisson, pierre).
 */

import type { Graphics } from "pixi.js";
import { getBuildingRule } from "@odin/core";
import type { Animal, Building, GameState, GatherSource, Rules, Walker } from "@odin/core";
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
  // Percepteur : manteau bleu nuit, bourse dorée.
  tax: { body: 0x2a3a6a, hat: 0x1a2440, item: 0xd9a441 },
  // Veilleur du guet : tunique rouge, seau d'eau.
  fire: { body: 0xa83a2a, hat: 0x5a2a1a, item: 0x6a8aa8 },
  // Gardienne du sauna : linge blanc, branches de bouleau.
  bath: { body: 0xeeeae0, hat: 0xc04a3a, item: 0x6f9a44 },
  // Conteur de sagas : manteau vert, harpe dorée.
  sagas: { body: 0x3d5a2e, hat: 0x2a1a10, item: 0xd9a441 },
  // Maître des runes : robe grise, bâton gravé.
  wisdom: { body: 0x6a6a72, hat: 0x3a3a44, item: 0xb89a6a },
  // Lutteur : tunique ocre, balle de cuir.
  games: { body: 0xb07a3a, item: 0x7a4a2a },
};

const JOB_LOOKS: Record<GatherSource, Look> = {
  forest: { body: 0x7a4a2a, hat: 0x5a3a20 },
  game: { body: 0x3f6a3a, hat: 0x2f4a2a },
  water: { body: 0x4a6a8a },
  rock: { body: 0x6a6a6a, hat: 0x8a8a80 },
  field: { body: 0x9a7a4a, hat: 0xd9c25c },
};

/** Métier d'un ouvrier, d'après son atelier. */
export function jobOf(
  w: Walker,
  byId: Map<number, Building>,
  rules: Rules,
): GatherSource | undefined {
  if (w.kind !== "gatherer") return undefined;
  const home = byId.get(w.home);
  return home ? getBuildingRule(rules, home.type).production?.gather?.source : undefined;
}

function lookFor(w: Walker, job: GatherSource | undefined): Look {
  switch (w.kind) {
    case "carrier":
      return { body: 0x5f7f8f };
    case "cart":
      return { body: 0x6f5f3f, hat: 0x3a2f1f };
    case "buyer":
      return { body: 0x8a4a2e, hat: 0x5a2a1a };
    case "gatherer":
      return JOB_LOOKS[job ?? "field"];
    case "service":
      return SERVICE_LOOKS[w.service ?? ""] ?? { body: 0x888888 };
    case "recruiter":
      return { body: 0x5a5a6a, hat: 0x2a2a30 };
    case "settler":
      return { body: 0x8a7a50, item: 0xa88b62 };
    case "emigrant":
      return { body: 0x707070, item: 0x6a6a6a };
    case "trader":
      return { body: 0x2f5a8a, hat: 0xb5402e, item: 0xd9a441 };
    case "trainee":
      return { body: 0xd8c8a0, hat: 0x7a5a30 };
  }
  return { body: 0x888888 };
}

/** Position (pieds) d'un personnage, `alpha` = fraction du tick en cours. */
export function walkerPosition(
  w: Walker,
  rules: Rules,
  alpha: number,
): { x: number; y: number; moving: boolean } {
  const moving = w.work === 0 && (w.x !== w.nx || w.y !== w.ny);
  const t = moving ? Math.min(1, (w.progress + alpha) / rules.walkers.ticksPerTile) : 0;
  const p = tileToWorld(w.x + 0.5 + (w.nx - w.x) * t, w.y + 0.5 + (w.ny - w.y) * t);
  return { x: p.x, y: p.y, moving };
}

/** Taille des personnages par rapport au dessin de base. */
const S = 1.8;

export function drawWalker(
  g: Graphics,
  w: Walker,
  rules: Rules,
  alpha: number,
  now: number,
  job: GatherSource | undefined,
  state: GameState,
): void {
  const { x, y, moving } = walkerPosition(w, rules, alpha);
  const look = lookFor(w, job);
  const phase = now / 110 + w.id;
  const stride = moving ? Math.sin(phase) * 2 : 0;
  // En marche : léger rebond ; à l'arrêt : respiration.
  const bob = moving ? Math.abs(Math.sin(phase)) : Math.sin(now / 600 + w.id) * 0.25;
  const working = w.work > 0;
  // Direction à l'écran (8 directions : gauche/droite × de face/de dos, ou de profil).
  const dir = screenHeading(w);
  // Au travail, il fait face à sa cible (arbre, rocher, eau).
  const face = working ? facing(w, state, job) : moving ? dir.face : 1;
  const back = moving && dir.back;
  const X = (dx: number): number => x + dx * S * face;
  const Y = (dy: number): number => y + (dy - bob) * S;

  g.ellipse(x, y, 4.5 * S, 2 * S).fill({ color: 0x000000, alpha: 0.22 });
  // Jambes qui alternent.
  g.rect(x + (-2 + stride * 0.5) * S, y - 5 * S, 1.6 * S, 5 * S).fill({ color: 0x3a2a1e });
  g.rect(x + (0.6 - stride * 0.5) * S, y - 5 * S, 1.6 * S, 5 * S).fill({ color: 0x3a2a1e });
  // Corps et tête.
  // Bras qui se balancent à contretemps des jambes.
  const swing = moving ? Math.sin(phase) * 1.6 : 0;
  g.rect(x - 4 * S, Y(-11 + swing * 0.4), 1.3 * S, 5 * S).fill({ color: shade(look.body, 0.85) });
  g.rect(x + 2.7 * S, Y(-11 - swing * 0.4), 1.3 * S, 5 * S).fill({ color: shade(look.body, 0.85) });
  g.roundRect(x - 3 * S, Y(-12), 6 * S, 8 * S, 2 * S).fill({ color: look.body });
  g.rect(x - 3 * S, Y(-7), 6 * S, 1 * S).fill({ color: shade(look.body, 0.7) });
  g.circle(x, Y(-14.5), 2.4 * S).fill({ color: look.head ?? SKIN });
  if (back) {
    // De dos : chevelure.
    g.ellipse(x, Y(-14.8), 2.3 * S, 2 * S).fill({ color: 0x6a4a2a });
  } else if (!look.head) {
    // De face ou de profil : yeux tournés vers la marche.
    const ex = moving ? dir.face * 0.6 : 0;
    g.circle(x + (ex - 0.8) * S, Y(-14.8), 0.35 * S).fill({ color: 0x1a1a1a });
    g.circle(x + (ex + 0.8) * S, Y(-14.8), 0.35 * S).fill({ color: 0x1a1a1a });
  }
  if (look.hat) {
    if (job === "field") g.ellipse(x, Y(-16.5), 4 * S, 1.2 * S).fill({ color: look.hat });
    else g.rect(x - 2.6 * S, Y(-17.5), 5.2 * S, 1.8 * S).fill({ color: look.hat });
  }

  if (w.kind === "gatherer") {
    if (working) drawTool(g, job, X, Y, now, w.id);
    else if (w.amount > 0) drawLoad(g, job, x, Y);
    else if (job === "game") bow(g, X, Y, 0);
    return;
  }
  if (
    (w.kind === "carrier" || w.kind === "buyer" || w.kind === "cart") &&
    w.amount > 0 &&
    w.resource
  ) {
    // Charge sur le dos, couleur de la ressource (sacs de grain pour l'acheteur).
    const color = RESOURCE_COLORS[w.resource] ?? 0xffffff;
    g.roundRect(X(-1), Y(-18), 7 * S, 6 * S, S)
      .fill({ color })
      .stroke({ width: 1, color: shade(color, 0.6) });
  } else if (w.kind === "trader") {
    // Ballot de marchandises sur le dos.
    g.roundRect(X(-1.5), Y(-19), 8 * S, 7 * S, S)
      .fill({ color: 0xd9a441 })
      .stroke({ width: 1, color: 0x7a5a20 });
  } else if (w.kind === "settler" || w.kind === "emigrant") {
    // Baluchon d'autant plus gros que le groupe est nombreux.
    const size = 3 + Math.min(4, w.amount / 2);
    g.circle(X(3.5), Y(-12), size * S).fill({ color: look.item ?? 0xa88b62 });
  } else if (w.kind === "service" && w.service === "market") {
    // Panier de la marchande : plein, à moitié, vide.
    const full = Object.values(w.cargo ?? {}).some((n) => n > 0);
    g.roundRect(X(2), Y(-9), 4.5 * S, 3 * S, S).fill({ color: 0x8a6a3a });
    if (full) g.ellipse(X(4.2), Y(-9), 2.2 * S, 1.2 * S).fill({ color: 0xe0c45a });
  } else if (look.item) {
    g.circle(X(3.5), Y(-8), 2 * S).fill({ color: look.item });
  }
}

/** Sens de la marche à l'écran : vers la gauche ou la droite, de dos ou de face. */
function screenHeading(w: Walker): { face: number; back: boolean } {
  const a = tileToWorld(w.x, w.y);
  const b = tileToWorld(w.nx, w.ny);
  const sx = b.x - a.x;
  const sy = b.y - a.y;
  return { face: sx < 0 ? -1 : 1, back: sy < 0 };
}

/** Côté vers lequel l'ouvrier travaille (+1 droite, −1 gauche à l'écran). */
function facing(w: Walker, state: GameState, job: GatherSource | undefined): number {
  if (job === "field" || job === "game" || !w.target) return 1;
  const tx = w.target % state.width;
  const ty = Math.floor(w.target / state.width);
  return tileToWorld(tx, ty).x >= tileToWorld(w.x, w.y).x ? 1 : -1;
}

type Mapper = (d: number) => number;

/** Outil animé pendant le travail. */
function drawTool(
  g: Graphics,
  job: GatherSource | undefined,
  X: Mapper,
  Y: Mapper,
  now: number,
  id: number,
): void {
  const swing = Math.sin(now / 140 + id);
  switch (job) {
    case "forest":
    case "rock": {
      // Hache ou pic qui frappe.
      const a = -1.2 + swing * 1.1;
      const hx = X(2.5);
      const hy = Y(-10);
      const ex = hx + Math.cos(a) * 9 * S * Math.sign(X(1) - X(0));
      const ey = hy + Math.sin(a) * 9 * S;
      g.moveTo(hx, hy)
        .lineTo(ex, ey)
        .stroke({ width: 1.2 * S, color: 0x6a4a2a });
      g.circle(ex, ey, 1.6 * S).fill({ color: job === "forest" ? 0xb8bcc4 : 0x8a8a8a });
      if (swing > 0.85) {
        // Copeaux ou éclats de pierre.
        for (let i = 0; i < 3; i++) {
          g.rect(ex + (i - 1) * 3, ey - 3 - i * 2, 2, 2).fill({
            color: job === "forest" ? 0xd9b07a : 0xc8c8c0,
          });
        }
      }
      break;
    }
    case "water": {
      // Canne à pêche, ligne et bouchon qui danse.
      const tipX = X(14);
      const tipY = Y(-20);
      g.moveTo(X(2), Y(-9))
        .lineTo(tipX, tipY)
        .stroke({ width: 1 * S, color: 0x7a5a30 });
      const floatY = Y(4) + Math.sin(now / 300 + id) * 1.5;
      g.moveTo(tipX, tipY).lineTo(tipX, floatY).stroke({ width: 0.6, color: 0xeeeeee });
      g.circle(tipX, floatY, 1.4 * S).fill({ color: 0xd9534f });
      break;
    }
    case "game":
      bow(g, X, Y, swing);
      break;
    case "field":
    default: {
      // Faucille / houe : le fermier se penche sur le sillon.
      const a = 0.6 + swing * 0.6;
      const hx = X(2.5);
      const hy = Y(-9);
      const ex = hx + Math.cos(a) * 8 * S * Math.sign(X(1) - X(0));
      const ey = hy + Math.sin(a) * 8 * S;
      g.moveTo(hx, hy)
        .lineTo(ex, ey)
        .stroke({ width: 1.1 * S, color: 0x7a5a30 });
      g.rect(ex - 2, ey - 1, 4, 2).fill({ color: 0xb8bcc4 });
      break;
    }
  }
}

function bow(g: Graphics, X: Mapper, Y: Mapper, draw: number): void {
  const cx = X(4);
  const cy = Y(-10);
  g.moveTo(cx, cy - 6 * S)
    .quadraticCurveTo(X(7), cy, cx, cy + 6 * S)
    .stroke({ width: 1.1 * S, color: 0x6a4a2a });
  const pull = X(4 - 2 * Math.max(0, draw));
  g.moveTo(cx, cy - 6 * S)
    .lineTo(pull, cy)
    .lineTo(cx, cy + 6 * S)
    .stroke({ width: 0.6, color: 0xdddddd });
}

/** Charge rapportée à l'atelier. */
function drawLoad(g: Graphics, job: GatherSource | undefined, x: number, Y: Mapper): void {
  switch (job) {
    case "forest":
      // Rondin sur l'épaule.
      g.roundRect(x - 7 * S, Y(-15), 14 * S, 2.6 * S, S).fill({ color: 0x9b6a3c });
      g.circle(x + 7 * S, Y(-13.7), 1.3 * S).fill({ color: 0xd9b07a });
      break;
    case "game":
      // Cerf sur les épaules.
      g.ellipse(x, Y(-16), 6 * S, 2.6 * S).fill({ color: 0x8a5a30 });
      g.circle(x + 6 * S, Y(-17), 1.6 * S).fill({ color: 0x7a4a28 });
      break;
    case "water":
      // Poissons au bout d'une ficelle.
      for (let i = 0; i < 3; i++) {
        g.ellipse(x + 4 * S, Y(-8 + i * 2.2), 2.4 * S, 0.9 * S).fill({ color: 0xa8c0cc });
      }
      break;
    default:
      // Bloc de pierre ou de minerai.
      g.roundRect(x - 3 * S, Y(-19), 6 * S, 4.5 * S, S).fill({ color: 0x9a9890 });
      break;
  }
}

/** Cerf : broute, fait quelques pas ; immobile quand un chasseur le vise. */
export function drawDeer(g: Graphics, a: Animal, rules: Rules, alpha: number, now: number): void {
  const ticks = rules.nature?.animalTicksPerTile ?? 10;
  const moving = !a.hunted && (a.x !== a.nx || a.y !== a.ny);
  const t = moving ? Math.min(1, (a.progress + alpha) / ticks) : 0;
  const p = tileToWorld(a.x + 0.5 + (a.nx - a.x) * t, a.y + 0.5 + (a.ny - a.y) * t);
  const dir = tileToWorld(a.nx, a.ny).x >= tileToWorld(a.x, a.y).x ? 1 : -1;
  const graze = !moving && !a.hunted && Math.sin(now / 900 + a.id) > 0.3;
  const s = 1.6;
  const body = 0x9a6a3a;
  g.ellipse(p.x, p.y, 5 * s, 1.8 * s).fill({ color: 0x000000, alpha: 0.2 });
  for (const dx of [-3, -1.5, 1.5, 3]) {
    g.rect(p.x + dx * s, p.y - 6 * s, 0.9 * s, 6 * s).fill({ color: shade(body, 0.7) });
  }
  g.ellipse(p.x, p.y - 7.5 * s, 4.5 * s, 2.4 * s).fill({ color: body });
  g.circle(p.x - 3.6 * s * dir, p.y - 8 * s, 1 * s).fill({ color: 0xf2e6d0 });
  // Cou et tête (baissés quand il broute).
  const hx = p.x + 4.2 * s * dir;
  const hy = graze ? p.y - 4 * s : p.y - 11.5 * s;
  g.moveTo(p.x + 3 * s * dir, p.y - 8.5 * s)
    .lineTo(hx, hy)
    .stroke({ width: 1.8 * s, color: body });
  g.ellipse(hx + 0.8 * s * dir, hy, 1.8 * s, 1.1 * s).fill({ color: shade(body, 0.9) });
  if (!graze) {
    // Bois.
    g.moveTo(hx, hy - 1 * s)
      .lineTo(hx - 1 * s * dir, hy - 4.5 * s)
      .moveTo(hx, hy - 1 * s)
      .lineTo(hx + 1.5 * s * dir, hy - 4 * s)
      .stroke({ width: 0.6 * s, color: 0x5a3a20 });
  }
}
