/**
 * Apparence des bâtiments, dessinée par code (aucune image à charger : le jeu
 * reste léger sur mobile). Un bâtiment inconnu reçoit un bloc neutre, donc
 * ajouter un bâtiment dans @odin/data ne casse jamais l'affichage.
 */

import { Texture } from "pixi.js";
import type { Graphics } from "pixi.js";
import { cobbleCanvas } from "./ground";
import {
  firstEliteLevel,
  getBuildingRule,
  isEliteHouse,
  isHouse,
  isRoadType,
  sanctuaryRemaining,
} from "@odin/core";
import type { Building, Resource, Rules } from "@odin/core";
import {
  footprint,
  heightAt,
  setFixedHeight,
  setLocalRotation,
  tileToWorld,
  viewRotation,
} from "./iso";
import { paintRecorded } from "./record";
import { RESOURCE_COLORS, mix, shade } from "./palette";
import { cylinder, flat, gableRoof, prism, pt, pyramidRoof } from "./shapes";

export interface DrawEnv {
  winter: boolean;
  houseId: string;
  rules: Rules;
}

/** Remplissage (0–1) d'un entrepôt pour une ressource. */
function fill(b: Building, env: DrawEnv, r: Resource): number {
  const capacity = getBuildingRule(env.rules, b.type).storage?.capacity ?? 800;
  return Math.min(1, (b.goods[r] ?? 0) / capacity);
}

/** Tas de marchandises dont la hauteur montre le remplissage. */
function pile(g: Graphics, x: number, y: number, r: Resource, f: number): void {
  if (f <= 0) return;
  const color = RESOURCE_COLORS[r] ?? 0xaaaaaa;
  const layers = Math.max(1, Math.round(f * 6));
  for (let i = 0; i < layers; i++) {
    if (r === "wood") {
      // Rondins empilés.
      cylinder(g, x + 0.12, y + 0.2, 0.07, 2.5, shade(color, 0.95 + (i % 2) * 0.1), i * 2.4);
      cylinder(g, x + 0.3, y + 0.2, 0.07, 2.5, shade(color, 1.05 - (i % 2) * 0.1), i * 2.4);
    } else {
      prism(g, x, y, 0.42, 0.38, 2.2, shade(color, 0.9 + (i % 2) * 0.15), i * 2.3);
    }
  }
}

const WOOD = 0x7a5233;
const DARK_WOOD = 0x553820;
const THATCH = 0xc9a45c;
const TURF = 0x5f8a3e;
const STONE = 0x9a9890;
const SNOW = 0xeef3f6;
const GOLD = 0xd9a441;

type Painter = (g: Graphics, b: Building, env: DrawEnv) => void;

/** Toit enneigé en hiver. */
const roofColor = (color: number, env: DrawEnv): number => (env.winter ? SNOW : color);

/** Maison longue générique (le cœur de l'architecture viking). */
function longhouse(
  g: Graphics,
  x: number,
  y: number,
  w: number,
  d: number,
  wallH: number,
  rise: number,
  wall: number,
  roof: number,
  env: DrawEnv,
  ridgeAlongX = true,
): void {
  prism(g, x, y, w, d, wallH, wall);
  // Porte sur la face gauche.
  const door = 0.22;
  const mid = x + w / 2;
  g.poly([
    ...pt(mid - door / 2, y + d, 0),
    ...pt(mid + door / 2, y + d, 0),
    ...pt(mid + door / 2, y + d, wallH * 0.7),
    ...pt(mid - door / 2, y + d, wallH * 0.7),
  ]).fill({
    color: 0x2b1c10,
  });
  gableRoof(g, x, y, w, d, wallH, rise, roofColor(roof, env), wall, ridgeAlongX);
}

/** Une maison sur deux est tournée d'un quart de tour : les rues ne forment pas un seul long toit. */
const turned = (b: Building): boolean => b.id % 2 === 0;

const HOUSES: Painter[] = [
  // Hutte : petite, chaume.
  (g, b, env) => longhouse(g, b.x + 0.45, b.y + 0.5, 1.1, 1.0, 7, 12, WOOD, THATCH, env, turned(b)),
  // Chaumière.
  (g, b, env) => longhouse(g, b.x + 0.3, b.y + 0.35, 1.4, 1.3, 9, 15, WOOD, THATCH, env, turned(b)),
  // Maison longue : toit de tourbe.
  (g, b, env) =>
    longhouse(g, b.x + 0.2, b.y + 0.25, 1.6, 1.45, 10, 18, DARK_WOOD, TURF, env, turned(b)),
  // Maison de rondins : murs plus hauts, cheminée de pierre.
  (g, b, env) => {
    longhouse(g, b.x + 0.18, b.y + 0.2, 1.64, 1.45, 12, 18, 0x6e4a2c, TURF, env, turned(b));
    prism(g, b.x + 0.25, b.y + 0.3, 0.22, 0.22, 26, STONE);
  },
  // Halle : plus haute, avec appentis.
  (g, b, env) => {
    prism(g, b.x + 0.15, b.y + 1.4, 0.7, 0.45, 6, WOOD);
    longhouse(g, b.x + 0.18, b.y + 0.15, 1.64, 1.25, 13, 20, DARK_WOOD, TURF, env, turned(b));
  },
  // Grande halle : pignons dorés.
  (g, b, env) => {
    longhouse(g, b.x + 0.15, b.y + 0.12, 1.7, 1.6, 15, 24, 0x6b4426, 0x4f7a35, env, turned(b));
    const tip = turned(b)
      ? pt(b.x + 1.0, b.y + 1.72, 15 + 24)
      : pt(b.x + 1.85, b.y + 0.92, 15 + 24);
    g.circle(tip[0]!, tip[1]!, 3).fill({ color: GOLD });
  },
  // Demeure de jarl : halle à toit de bardeaux rouges, palissade et bannière.
  (g, b, env) => {
    flat(g, b.x + 0.05, b.y + 0.05, 1.9, 1.9, env.winter ? 0xe5ebee : 0x7d8a5a);
    longhouse(g, b.x + 0.15, b.y + 0.12, 1.7, 1.6, 17, 26, 0x5a3a22, 0x8a3a2a, env, turned(b));
    for (const [dx, dy] of [
      [0.1, 1.85],
      [1.85, 1.85],
      [1.85, 0.1],
    ] as const) {
      prism(g, b.x + dx, b.y + dy, 0.08, 0.08, 9, DARK_WOOD);
    }
    const top = pt(b.x + 0.2, b.y + 1.8, 9);
    g.rect(top[0]! - 0.5, top[1]! - 22, 1.5, 22).fill({ color: DARK_WOOD });
    g.poly([top[0]! + 1, top[1]! - 22, top[0]! + 10, top[1]! - 19, top[0]! + 1, top[1]! - 15]).fill(
      { color: 0xd9a441 },
    );
  },
];

/** Ombre portée douce vers la droite de l'écran (soleil en haut à gauche), quel que soit l'angle. */
function castShadow(g: Graphics, b: Building): void {
  const s = b.size;
  const f = footprint(b.x + s * 0.1, b.y + s * 0.1, s * 0.85);
  const dx = s * 9;
  const dy = s * 2;
  g.poly(f.map((v, i) => v + (i % 2 === 0 ? dx : dy))).fill({ color: 0x1a2410, alpha: 0.22 });
}

const COBBLES = new Map<boolean, Texture>();
/**
 * Barrage routier : deux poteaux et une barrière rayée rouge et blanc, posée
 * en travers du chemin (`alongY` : la barrière suit l'axe y, pour un chemin est-ouest).
 */
export function roadblock(g: Graphics, x: number, y: number, alongY: boolean): void {
  const post = 0x5a3a20;
  const box = (u: number, v: number, w: number, d: number, h: number, c: number, lift = 0): void =>
    alongY ? prism(g, x + v, y + u, d, w, h, c, lift) : prism(g, x + u, y + v, w, d, h, c, lift);
  box(0.04, 0.42, 0.14, 0.14, 22, post);
  box(0.82, 0.42, 0.14, 0.14, 22, post);
  for (let i = 0; i < 6; i++) {
    box(0.08 + i * 0.14, 0.44, 0.14, 0.1, 7, i % 2 ? 0xf2efe6 : 0xc0302a, 12);
  }
}

function cobbles(winter: boolean): Texture {
  let t = COBBLES.get(winter);
  if (!t) {
    t = Texture.from(cobbleCanvas(winter));
    t.source.addressMode = "repeat";
    COBBLES.set(winter, t);
  }
  return t;
}

const PAINTERS: Record<string, Painter> = {
  road: (g, b, env) => {
    g.poly(footprint(b.x, b.y, 1)).fill({ texture: cobbles(env.winter), textureSpace: "global" });
  },

  barley_farm: (g, b, env) => {
    const ground = env.winter ? 0xdfe5e8 : 0x8a6a3e;
    flat(g, b.x + 0.05, b.y + 0.05, 2.9, 2.9, ground);
    if (!env.winter) {
      // L'orge pousse au fil du travail des fermiers : vert, puis doré à la récolte.
      const sessions = getBuildingRule(env.rules, b.type).production?.gather?.sessions ?? 1;
      const f = Math.min(1, b.growth / sessions);
      const crop = mix(0x6f9a3e, 0xe0c45a, f);
      for (let i = 0; i < 5; i++) {
        flat(g, b.x + 0.2 + i * 0.55, b.y + 0.15, 0.3, 1.9, shade(0x6a4e2c, 1.1), 1);
        if (f > 0) flat(g, b.x + 0.22 + i * 0.55, b.y + 0.17, 0.26, 1.86, crop, 1 + f * 5);
      }
    }
    longhouse(g, b.x + 1.9, b.y + 2.0, 1.0, 0.9, 7, 10, WOOD, THATCH, env);
  },

  fishing_hut: (g, b, env) => {
    flat(g, b.x, b.y, 2, 2, 0x9c7a50);
    longhouse(g, b.x + 0.2, b.y + 0.2, 1.2, 1.0, 8, 12, WOOD, THATCH, env);
    // Filets qui sèchent.
    for (let i = 0; i < 3; i++) prism(g, b.x + 1.5, b.y + 0.3 + i * 0.5, 0.05, 0.05, 12, DARK_WOOD);
    flat(g, b.x + 1.3, b.y + 1.4, 0.6, 0.5, 0x4a6a7a, 1);
  },

  hunting_lodge: (g, b, env) => {
    longhouse(g, b.x + 0.2, b.y + 0.3, 1.5, 1.2, 8, 13, DARK_WOOD, TURF, env);
    prism(g, b.x + 1.4, b.y + 1.5, 0.4, 0.4, 3, 0x8a6a4a);
  },

  woodcutter: (g, b, env) => {
    longhouse(g, b.x + 0.15, b.y + 0.2, 1.2, 1.0, 8, 12, WOOD, THATCH, env);
    // Pile de rondins.
    for (let i = 0; i < 3; i++)
      cylinder(g, b.x + 1.45, b.y + 1.0 + i * 0.25, 0.1, 3, 0x9b6a3c, i * 3);
    flat(g, b.x + 1.2, b.y + 1.5, 0.6, 0.4, 0xc49660, 1);
  },

  quarry: (g, b) => {
    flat(g, b.x + 0.05, b.y + 0.05, 1.9, 1.9, 0x8f8a80);
    prism(g, b.x + 0.2, b.y + 0.2, 0.6, 0.6, 10, STONE);
    prism(g, b.x + 1.0, b.y + 0.3, 0.7, 0.5, 6, 0xb0ada4);
    prism(g, b.x + 0.5, b.y + 1.1, 0.5, 0.5, 4, 0xb8b5ac);
    prism(g, b.x + 1.3, b.y + 1.2, 0.1, 0.1, 16, DARK_WOOD);
  },

  iron_mine: (g, b, env) => {
    flat(g, b.x + 0.05, b.y + 0.05, 1.9, 1.9, 0x6e665e);
    prism(g, b.x + 0.2, b.y + 0.2, 1.5, 1.0, 12, 0x7d7a74);
    g.poly([
      ...pt(b.x + 0.7, b.y + 1.2, 0),
      ...pt(b.x + 1.2, b.y + 1.2, 0),
      ...pt(b.x + 1.2, b.y + 1.2, 8),
      ...pt(b.x + 0.7, b.y + 1.2, 8),
    ]).fill({
      color: 0x1a1512,
    });
    pyramidRoof(g, b.x + 0.2, b.y + 0.2, 1.5, 1.0, 12, 8, roofColor(0x5a5048, env));
    prism(g, b.x + 1.3, b.y + 1.5, 0.4, 0.3, 4, 0x8a4a30);
  },

  granary: (g, b, env) => {
    // Sacs de grain au pied du grenier : leur nombre montre le remplissage.
    const sacks = Math.round(fill(b, env, "food") * 10);
    for (let i = 0; i < sacks; i++) {
      const row = Math.floor(i / 5);
      cylinder(g, b.x + 0.35 + (i % 5) * 0.5, b.y + 2.8 - row * 0.05, 0.13, 5, 0xd9c08a, row * 4);
    }
    // Grenier sur pilotis.
    for (const [dx, dy] of [
      [0.4, 0.4],
      [2.4, 0.4],
      [0.4, 2.4],
      [2.4, 2.4],
    ] as const) {
      prism(g, b.x + dx, b.y + dy, 0.15, 0.15, 6, DARK_WOOD);
    }
    prism(g, b.x + 0.3, b.y + 0.3, 2.4, 2.3, 14, 0x8c6238, 6);
    gableRoof(g, b.x + 0.3, b.y + 0.3, 2.4, 2.3, 20, 18, roofColor(THATCH, env), 0x8c6238, true);
  },

  storehouse: (g, b, env) => {
    longhouse(g, b.x + 0.1, b.y + 0.15, 1.8, 1.0, 11, 14, 0x6e4a2c, 0x7a5a3a, env);
    // Cour de l'entrepôt : un tas par ressource, qui monte avec le stock.
    flat(g, b.x + 0.05, b.y + 1.2, 1.9, 0.75, env.winter ? 0xd5d8d6 : 0x9c8462);
    pile(g, b.x + 0.1, b.y + 1.45, "wood", fill(b, env, "wood"));
    pile(g, b.x + 0.75, b.y + 1.45, "stone", fill(b, env, "stone"));
    pile(g, b.x + 1.4, b.y + 1.45, "iron", fill(b, env, "iron"));
  },

  caravan_post: (g, b, env) => {
    flat(g, b.x, b.y, 2, 2, 0x9a7a50);
    longhouse(g, b.x + 0.2, b.y + 0.2, 1.4, 1.0, 10, 14, WOOD, TURF, env);
    // Chariot bâché et cheval de bât.
    prism(g, b.x + 0.4, b.y + 1.4, 0.8, 0.4, 6, WOOD, 3);
    gableRoof(g, b.x + 0.4, b.y + 1.4, 0.8, 0.4, 9, 5, 0xe8e0d0, 0xe8e0d0, true);
    const p = pt(b.x + 1.6, b.y + 1.6, 5);
    g.ellipse(p[0]!, p[1]!, 6, 3.5).fill({ color: 0x6a3a1a });
  },

  trading_post: (g, b, env) => {
    flat(g, b.x, b.y, 2, 2, 0x8a6a44);
    longhouse(g, b.x + 0.2, b.y + 0.2, 1.4, 1.1, 10, 14, WOOD, TURF, env);
    // Ballots de marchandises colorés.
    prism(g, b.x + 1.4, b.y + 1.4, 0.3, 0.3, 4, 0xa03a2a);
    prism(g, b.x + 1.0, b.y + 1.5, 0.3, 0.3, 4, 0x2f5a8a);
    prism(g, b.x + 1.65, b.y + 1.05, 0.08, 0.08, 24, DARK_WOOD);
    g.poly([
      ...pt(b.x + 1.7, b.y + 1.05, 24),
      ...pt(b.x + 1.7, b.y + 1.6, 18),
      ...pt(b.x + 1.7, b.y + 1.05, 14),
    ]).fill({
      color: 0xd9d0b8,
    });
  },

  shipyard: (g, b, env) => {
    flat(g, b.x, b.y, 3, 3, env.winter ? 0xd8dde0 : 0x9a7a50);
    // Cale de lancement en planches.
    flat(g, b.x + 0.2, b.y + 1.0, 2.6, 1.0, 0x7a5a36);
    longhouse(g, b.x + 0.2, b.y + 0.1, 1.2, 0.8, 9, 12, WOOD, TURF, env);
    // Drakkar sur la cale : coque, proue en tête de dragon, voile rayée.
    g.poly([
      ...pt(b.x + 0.4, b.y + 1.5, 10),
      ...pt(b.x + 2.6, b.y + 1.5, 10),
      ...pt(b.x + 2.3, b.y + 1.5, 3),
      ...pt(b.x + 0.7, b.y + 1.5, 3),
    ])
      .fill({ color: 0x5a3a1e })
      .stroke({ width: 1, color: 0x2a1a10 });
    const prow = pt(b.x + 2.6, b.y + 1.5, 10);
    g.poly([prow[0]!, prow[1]!, prow[0]! + 5, prow[1]! - 9, prow[0]! + 2, prow[1]! - 1]).fill({
      color: 0x5a3a1e,
    });
    for (let i = 0; i < 5; i++) {
      const s = pt(b.x + 0.8 + i * 0.35, b.y + 1.5, 9);
      g.circle(s[0]!, s[1]!, 2.5).fill({ color: i % 2 ? 0xd9a441 : 0xb5402e });
    }
    prism(g, b.x + 1.45, b.y + 1.45, 0.06, 0.06, 34, DARK_WOOD);
    g.poly([
      ...pt(b.x + 1.1, b.y + 1.5, 32),
      ...pt(b.x + 1.9, b.y + 1.5, 32),
      ...pt(b.x + 1.9, b.y + 1.5, 16),
      ...pt(b.x + 1.1, b.y + 1.5, 16),
    ]).fill({ color: 0xe8dcc0 });
    g.poly([
      ...pt(b.x + 1.1, b.y + 1.5, 27),
      ...pt(b.x + 1.9, b.y + 1.5, 27),
      ...pt(b.x + 1.9, b.y + 1.5, 21),
      ...pt(b.x + 1.1, b.y + 1.5, 21),
    ]).fill({ color: 0xb5402e });
    // Rondins en attente.
    prism(g, b.x + 0.3, b.y + 2.3, 0.9, 0.2, 3, WOOD);
    prism(g, b.x + 0.3, b.y + 2.55, 0.9, 0.2, 3, WOOD);
  },

  market: (g, b, env) => {
    flat(g, b.x, b.y, 2, 2, env.winter ? 0xd5d8d6 : 0xb09670);
    const stripes = [0xb5402e, 0xe8d8b0, 0x2f6a9a];
    const stalls: Array<[number, number]> = [
      [0.15, 0.15],
      [1.05, 0.15],
      [0.15, 1.05],
      [1.05, 1.05],
    ];
    stalls.forEach(([dx, dy], i) => {
      prism(g, b.x + dx, b.y + dy, 0.8, 0.8, 5, WOOD);
      pyramidRoof(
        g,
        b.x + dx - 0.05,
        b.y + dy - 0.05,
        0.9,
        0.9,
        9,
        6,
        roofColor(stripes[i % 3]!, env),
      );
    });
  },

  well: (g, b) => {
    cylinder(g, b.x + 0.5, b.y + 0.5, 0.28, 6, STONE);
    const c = tileToWorld(b.x + 0.5, b.y + 0.5);
    g.ellipse(c.x, c.y - 6, 9, 4.5).fill({ color: 0x3f7fb0 });
    prism(g, b.x + 0.2, b.y + 0.45, 0.06, 0.06, 16, DARK_WOOD);
    prism(g, b.x + 0.74, b.y + 0.45, 0.06, 0.06, 16, DARK_WOOD);
    prism(g, b.x + 0.2, b.y + 0.45, 0.6, 0.06, 2, DARK_WOOD, 16);
  },

  healer_hut: (g, b, env) => {
    flat(g, b.x + 1.1, b.y + 1.1, 0.8, 0.8, env.winter ? 0xdfe5e8 : 0x4f7a3a);
    if (!env.winter) {
      for (let i = 0; i < 4; i++) {
        const c = tileToWorld(b.x + 1.25 + (i % 2) * 0.4, b.y + 1.25 + Math.floor(i / 2) * 0.4);
        g.circle(c.x, c.y - 2, 2.5).fill({ color: i % 2 ? 0xc96fb0 : 0xe8e070 });
      }
    }
    longhouse(g, b.x + 0.15, b.y + 0.15, 1.2, 1.0, 8, 13, WOOD, TURF, env);
  },

  mead_hall: (g, b, env) => {
    longhouse(g, b.x + 0.15, b.y + 0.3, 2.7, 2.0, 14, 24, 0x6b4426, 0x4f7a35, env);
    const tip = pt(b.x + 2.95, b.y + 1.3, 14 + 24);
    g.circle(tip[0]!, tip[1]!, 3.5).fill({ color: GOLD });
    cylinder(g, b.x + 0.4, b.y + 2.6, 0.12, 6, 0x8a5a30);
  },

  garden: (g, b, env) => {
    flat(g, b.x + 0.06, b.y + 0.06, 0.88, 0.88, env.winter ? 0xe0e8ea : 0x5f9a44);
    if (!env.winter) {
      const colors = [0xe8e070, 0xc96fb0, 0xf0f0f0, 0xd9534f];
      for (let i = 0; i < 6; i++) {
        const c = tileToWorld(b.x + 0.2 + (i % 3) * 0.3, b.y + 0.25 + Math.floor(i / 3) * 0.45);
        g.circle(c.x, c.y - 1.5, 2.2).fill({ color: colors[(i + b.id) % colors.length]! });
      }
    }
    // Bouleau : tronc blanc, feuillage clair.
    prism(g, b.x + 0.62, b.y + 0.62, 0.07, 0.07, 18, 0xeeeeee);
    const top = pt(b.x + 0.65, b.y + 0.65, 22);
    g.circle(top[0]!, top[1]!, 8).fill({ color: env.winter ? 0xdfe6ea : 0x8cbf4a });
  },

  runestone: (g, b, env) => {
    flat(g, b.x + 0.15, b.y + 0.15, 0.7, 0.7, env.winter ? 0xdfe5e8 : 0x8a9a6a);
    const base = pt(b.x + 0.5, b.y + 0.55);
    const [x, y] = [base[0]!, base[1]!];
    g.poly([x - 7, y, x - 8, y - 22, x - 3, y - 32, x + 4, y - 31, x + 8, y - 20, x + 7, y]).fill({
      color: 0x8f8d86,
    });
    g.poly([x + 7, y, x + 8, y - 20, x + 10, y - 19, x + 9, y - 1]).fill({ color: 0x6f6d66 });
    // Ruban gravé, peint en rouge.
    g.moveTo(x - 6, y - 4)
      .bezierCurveTo(x - 8, y - 20, x, y - 30, x + 6, y - 18)
      .stroke({ width: 2, color: 0xb5402e });
    g.moveTo(x - 3, y - 14)
      .lineTo(x + 3, y - 10)
      .stroke({ width: 1.2, color: 0x2a2a2a });
    g.moveTo(x - 2, y - 20)
      .lineTo(x + 2, y - 16)
      .stroke({ width: 1.2, color: 0x2a2a2a });
  },

  royal_hall: (g, b, env) => {
    flat(g, b.x + 0.05, b.y + 0.05, 2.9, 2.9, env.winter ? 0xe5ebee : 0x9a8a6a);
    longhouse(g, b.x + 0.2, b.y + 0.35, 2.6, 2.1, 18, 30, 0x5a3a22, 0x3a2a1e, env);
    // Têtes de dragon dorées aux pignons, bannière royale.
    for (const p of [pt(b.x + 0.2, b.y + 1.4, 48), pt(b.x + 2.8, b.y + 1.4, 48)]) {
      g.circle(p[0]!, p[1]!, 4).fill({ color: GOLD });
    }
    const top = pt(b.x + 2.7, b.y + 2.7, 0);
    g.rect(top[0]! - 0.8, top[1]! - 40, 2, 40).fill({ color: DARK_WOOD });
    g.poly([top[0]! + 1, top[1]! - 40, top[0]! + 14, top[1]! - 36, top[0]! + 1, top[1]! - 31]).fill(
      { color: 0x2f5a8a },
    );
    cylinder(g, b.x + 1.5, b.y + 2.75, 0.1, 5, GOLD);
  },

  tax_office: (g, b, env) => {
    longhouse(g, b.x + 0.2, b.y + 0.25, 1.6, 1.4, 11, 16, WOOD, 0x3a4a6a, env);
    // Coffre et pièces devant la porte.
    prism(g, b.x + 0.8, b.y + 1.7, 0.35, 0.22, 4, DARK_WOOD);
    const c = pt(b.x + 0.98, b.y + 1.8, 5);
    g.circle(c[0]!, c[1]!, 2.5).fill({ color: GOLD });
  },

  watch_house: (g, b, env) => {
    prism(g, b.x + 0.2, b.y + 0.2, 0.6, 0.6, 20, WOOD);
    pyramidRoof(g, b.x + 0.12, b.y + 0.12, 0.76, 0.76, 20, 10, roofColor(0x8a3a2a, env));
    // Brasero et seaux d'eau.
    const p = pt(b.x + 0.9, b.y + 0.9, 0);
    g.rect(p[0]! - 1, p[1]! - 8, 2, 8).fill({ color: 0x3a3a3a });
    g.circle(p[0]!, p[1]! - 10, 3).fill({ color: 0xe8702a });
    cylinder(g, b.x + 0.15, b.y + 0.9, 0.08, 4, 0x6a8aa8);
  },

  sheepfold: (g, b, env) => {
    flat(g, b.x + 0.05, b.y + 0.05, 2.9, 2.9, env.winter ? 0xe2e8ea : 0x7fae52);
    // Enclos et moutons (moins nombreux dehors l'hiver).
    for (let i = 0; i < 7; i++) {
      prism(g, b.x + 0.1 + i * 0.4, b.y + 0.1, 0.05, 0.05, 5, DARK_WOOD);
      prism(g, b.x + 0.1, b.y + 0.1 + i * 0.4, 0.05, 0.05, 5, DARK_WOOD);
    }
    const sheep = env.winter ? 2 : 6;
    for (let i = 0; i < sheep; i++) {
      const c = tileToWorld(b.x + 0.5 + (i % 3) * 0.55, b.y + 0.5 + Math.floor(i / 3) * 0.6);
      g.ellipse(c.x, c.y - 3, 5, 3.5).fill({ color: 0xf2efe6 });
      g.circle(c.x - 4, c.y - 4, 1.8).fill({ color: 0x2a2420 });
    }
    longhouse(g, b.x + 1.7, b.y + 1.8, 1.15, 1.0, 7, 11, WOOD, THATCH, env);
  },

  apiary: (g, b, env) => {
    flat(g, b.x + 0.05, b.y + 0.05, 1.9, 1.9, env.winter ? 0xe0e8ea : 0x6f9a44);
    if (!env.winter) {
      for (let i = 0; i < 6; i++) {
        const c = tileToWorld(b.x + 0.25 + (i % 3) * 0.6, b.y + 1.55 + Math.floor(i / 3) * 0.25);
        g.circle(c.x, c.y - 1.5, 2).fill({ color: i % 2 ? 0xe8e070 : 0xc96fb0 });
      }
    }
    // Ruches de paille tressée (skeps).
    for (let i = 0; i < 4; i++) {
      const c = tileToWorld(b.x + 0.35 + (i % 2) * 0.7, b.y + 0.35 + Math.floor(i / 2) * 0.6);
      g.ellipse(c.x, c.y - 6, 6, 7).fill({ color: env.winter ? 0xd8d0b8 : 0xd9b25a });
      g.ellipse(c.x, c.y - 3, 6, 2).fill({ color: 0xb08a3a });
    }
  },

  sealer: (g, b, env) => {
    flat(g, b.x, b.y, 2, 2, 0x8f7a5a);
    longhouse(g, b.x + 0.15, b.y + 0.2, 1.2, 1.0, 8, 12, DARK_WOOD, TURF, env);
    // Chaudron où fond la graisse, tonneaux d'huile.
    cylinder(g, b.x + 1.5, b.y + 0.6, 0.22, 5, 0x3a3a3a);
    const p = pt(b.x + 1.5, b.y + 0.6, 7);
    g.circle(p[0]!, p[1]! - 3, 3).fill({ color: 0xd9d0b8, alpha: 0.6 });
    for (let i = 0; i < 3; i++) cylinder(g, b.x + 0.4 + i * 0.4, b.y + 1.6, 0.13, 6, 0x6a4a2a);
  },

  mead_brewery: (g, b, env) => {
    longhouse(g, b.x + 0.15, b.y + 0.2, 1.5, 1.2, 10, 15, 0x6e4a2c, THATCH, env);
    // Tonneaux d'hydromel dorés.
    for (let i = 0; i < 3; i++) cylinder(g, b.x + 0.4 + i * 0.45, b.y + 1.65, 0.15, 7, 0x8a5a30);
    for (let i = 0; i < 3; i++) {
      const c = pt(b.x + 0.4 + i * 0.45, b.y + 1.65, 7);
      g.circle(c[0]!, c[1]!, 2).fill({ color: GOLD });
    }
  },

  smithy: (g, b, env) => {
    flat(g, b.x + 0.05, b.y + 0.05, 1.9, 1.9, env.winter ? 0xd8dadb : 0x7a7068);
    prism(g, b.x + 0.2, b.y + 0.2, 1.3, 1.1, 10, STONE);
    pyramidRoof(g, b.x + 0.15, b.y + 0.15, 1.4, 1.2, 10, 10, roofColor(0x4a4a4a, env));
    prism(g, b.x + 1.2, b.y + 0.3, 0.25, 0.25, 26, 0x6a6660);
    // Enclume et forge rougeoyante.
    prism(g, b.x + 0.9, b.y + 1.5, 0.3, 0.15, 4, 0x3a3a3a);
    const p = pt(b.x + 0.5, b.y + 1.4, 3);
    g.circle(p[0]!, p[1]!, 3.5).fill({ color: 0xe8702a });
  },

  masons_guild: (g, b, env) => {
    flat(g, b.x + 0.05, b.y + 0.05, 1.9, 1.9, env.winter ? 0xd8dadb : 0x8a8070);
    longhouse(g, b.x + 0.2, b.y + 0.2, 1.3, 0.9, 9, 12, 0x6e4a2c, TURF, env);
    // Blocs de pierre taillée et dalles empilées dans la cour.
    prism(g, b.x + 1.3, b.y + 1.3, 0.35, 0.35, 5, STONE);
    prism(g, b.x + 1.35, b.y + 1.35, 0.25, 0.25, 9, 0xb8b2a8);
    prism(g, b.x + 0.4, b.y + 1.4, 0.6, 0.35, 3, 0xa8a296);
  },

  sauna: (g, b, env) => {
    flat(g, b.x + 0.05, b.y + 0.05, 1.9, 1.9, env.winter ? 0xe0e8ea : 0x6f8a5a);
    longhouse(g, b.x + 0.3, b.y + 0.3, 1.2, 1.0, 8, 10, 0x8a5a30, TURF, env);
    prism(g, b.x + 0.35, b.y + 0.4, 0.2, 0.2, 22, STONE);
    // Vapeur et baquet d'eau froide.
    const s = pt(b.x + 0.45, b.y + 0.5, 26);
    g.circle(s[0]!, s[1]! - 4, 4).fill({ color: 0xffffff, alpha: 0.5 });
    g.circle(s[0]! + 4, s[1]! - 10, 3).fill({ color: 0xffffff, alpha: 0.35 });
    cylinder(g, b.x + 1.6, b.y + 1.5, 0.22, 4, 0x6a4a2a);
    const w = pt(b.x + 1.6, b.y + 1.5, 4);
    g.ellipse(w[0]!, w[1]!, 6, 3).fill({ color: 0x5a8ab0 });
  },

  skald_hall: (g, b, env) => {
    flat(g, b.x + 0.05, b.y + 0.05, 2.9, 2.9, env.winter ? 0xe5ebee : 0x8a9a6a);
    longhouse(g, b.x + 0.25, b.y + 0.3, 2.5, 1.6, 14, 24, 0x5a3a22, 0x3d5a2e, env);
    // Feu de camp et bancs devant la halle : on y récite les sagas.
    const f = pt(b.x + 1.5, b.y + 2.4, 0);
    g.circle(f[0]!, f[1]! - 3, 4).fill({ color: 0xe8702a });
    g.circle(f[0]!, f[1]! - 6, 2.5).fill({ color: 0xffd040 });
    prism(g, b.x + 0.7, b.y + 2.2, 0.5, 0.12, 3, WOOD);
    prism(g, b.x + 1.9, b.y + 2.2, 0.5, 0.12, 3, WOOD);
    const tip = pt(b.x + 2.75, b.y + 1.1, 14 + 24);
    g.circle(tip[0]!, tip[1]!, 3).fill({ color: 0xb5402e });
  },

  // --- Culture : écoles et lieux de spectacle -------------------------------

  skald_school: (g, b, env) => {
    flat(g, b.x + 0.05, b.y + 0.05, 1.9, 1.9, env.winter ? 0xe5ebee : 0x8a9a6a);
    longhouse(g, b.x + 0.2, b.y + 0.25, 1.5, 1.1, 10, 16, 0x5a3a22, THATCH, env);
    // Harpe posée devant l'école.
    prism(g, b.x + 1.6, b.y + 1.5, 0.08, 0.3, 10, GOLD);
  },

  rune_school: (g, b, env) => {
    flat(g, b.x + 0.05, b.y + 0.05, 1.9, 1.9, env.winter ? 0xe5ebee : 0x8f8a74);
    longhouse(g, b.x + 0.2, b.y + 0.25, 1.4, 1.1, 10, 16, DARK_WOOD, TURF, env);
    // Petites pierres gravées d'exercice.
    for (let i = 0; i < 3; i++) prism(g, b.x + 0.35 + i * 0.45, b.y + 1.6, 0.18, 0.12, 8, STONE);
  },

  thing_stone: (g, b, env) => {
    flat(g, b.x + 0.05, b.y + 0.05, 1.9, 1.9, env.winter ? 0xe5ebee : 0x7f9a5a);
    // Cercle de pierres levées autour de la pierre de loi.
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      prism(
        g,
        b.x + 0.92 + Math.cos(a) * 0.7,
        b.y + 0.92 + Math.sin(a) * 0.7,
        0.16,
        0.16,
        12,
        STONE,
      );
    }
    prism(g, b.x + 0.82, b.y + 0.82, 0.36, 0.36, 24, 0x8a8478);
    const top = pt(b.x + 1, b.y + 1, 26);
    g.circle(top[0]!, top[1]!, 2.5).fill({ color: 0xb5402e });
  },

  training_yard: (g, b, env) => {
    flat(g, b.x + 0.05, b.y + 0.05, 1.9, 1.9, env.winter ? 0xe5ebee : 0xb89a6a);
    longhouse(g, b.x + 0.15, b.y + 0.15, 0.9, 0.8, 8, 12, WOOD, THATCH, env);
    // Poteaux d'entraînement et cibles.
    prism(g, b.x + 1.4, b.y + 0.4, 0.1, 0.1, 16, DARK_WOOD);
    prism(g, b.x + 1.4, b.y + 1.3, 0.1, 0.1, 16, DARK_WOOD);
    const t = pt(b.x + 0.6, b.y + 1.55, 8);
    g.circle(t[0]!, t[1]!, 5)
      .fill({ color: 0xf2efe6 })
      .circle(t[0]!, t[1]!, 2.5)
      .fill({ color: 0xb5402e });
  },

  games_field: (g, b, env) => {
    flat(g, b.x + 0.05, b.y + 0.05, 2.9, 2.9, env.winter ? 0xe5ebee : 0x7aa04a);
    // Lice de lutte (sable) et palissade basse autour du champ.
    flat(g, b.x + 0.7, b.y + 0.7, 1.6, 1.6, env.winter ? 0xd8dde0 : 0xd8c08a, 1);
    for (let i = 0; i < 6; i++) {
      prism(g, b.x + 0.1 + i * 0.5, b.y + 0.1, 0.35, 0.08, 5, WOOD);
      prism(g, b.x + 0.1, b.y + 0.1 + i * 0.5, 0.08, 0.35, 5, WOOD);
    }
    // Tribune de bois et bannière.
    prism(g, b.x + 2.4, b.y + 0.4, 0.45, 2.2, 10, WOOD);
    prism(g, b.x + 2.6, b.y + 0.4, 0.25, 2.2, 6, DARK_WOOD, 10);
    prism(g, b.x + 0.4, b.y + 2.5, 0.06, 0.06, 26, DARK_WOOD);
    flat(g, b.x + 0.46, b.y + 2.5, 0.4, 0.05, 0xb5402e, 20);
  },

  temple_odin: (g, b, env) => staveChurch(g, b, 0x5a3a22, 0x3a2a1e, 0x8fb6d9, env),
  temple_thor: (g, b, env) => staveChurch(g, b, 0x6b3a22, 0x2e2a2a, 0xe0c040, env),
  torg: (g, b, env) => {
    flat(g, b.x + 0.05, b.y + 0.05, 2.9, 2.9, env.winter ? 0xdfe3e5 : 0xb0a488);
    // Grande place : étals couverts tout autour, pierre levée au centre.
    const colors = [0xb8322a, 0x2f5a8a, 0xd9a441, 0x3d5a2e];
    for (let i = 0; i < 4; i++) {
      prism(g, b.x + 0.2 + i * 0.68, b.y + 0.2, 0.5, 0.45, 7, WOOD);
      gableRoof(
        g,
        b.x + 0.15 + i * 0.68,
        b.y + 0.15,
        0.6,
        0.55,
        7,
        6,
        roofColor(colors[i]!, env),
        WOOD,
        true,
      );
      prism(g, b.x + 0.2, b.y + 0.95 + i * 0.5, 0.45, 0.4, 7, WOOD);
    }
    prism(g, b.x + 1.6, b.y + 1.6, 0.3, 0.3, 22, STONE);
  },

  temple_freyja: (g, b, env) => staveChurch(g, b, 0x7a5233, 0x3d5a2e, 0xd98aa8, env),
  temple_tyr: (g, b, env) => staveChurch(g, b, 0x5e4a38, 0x3a3a40, 0xd04a2a, env),
  sanctuary_tyr: (g, b, env) => sanctuary(g, b, 0x54402e, 0x34343a, 0xd04a2a, env),
  temple_njord: (g, b, env) => staveChurch(g, b, 0x4a5a5e, 0x2e3a40, 0x40a0c0, env),
  temple_frigg: (g, b, env) => staveChurch(g, b, 0x6a4a5a, 0x3a2a36, 0xe0c0e0, env),
  temple_heimdall: (g, b, env) => staveChurch(g, b, 0x5a5040, 0x3a3a3a, 0xf0e0a0, env),
  temple_skadi: (g, b, env) => staveChurch(g, b, 0x5a6070, 0x3a4050, 0xe8f4ff, env),
  sanctuary_njord: (g, b, env) => sanctuary(g, b, 0x4a5a5e, 0x2e3a40, 0x40a0c0, env),
  sanctuary_frigg: (g, b, env) => sanctuary(g, b, 0x6a4a5a, 0x3a2a36, 0xe0c0e0, env),
  sanctuary_heimdall: (g, b, env) => sanctuary(g, b, 0x5a5040, 0x3a3a3a, 0xf0e0a0, env),
  sanctuary_skadi: (g, b, env) => sanctuary(g, b, 0x5a6070, 0x3a4050, 0xe8f4ff, env),

  avenue: (g, b, env) => {
    // Dalles de pierre bordées de deux petits bouleaux.
    flat(g, b.x, b.y, 1, 1, env.winter ? 0xd8dcde : 0xb8ae98);
    flat(g, b.x + 0.12, b.y + 0.12, 0.76, 0.76, env.winter ? 0xe2e6e8 : 0xc8bea6, 0.5);
    for (const [dx, dy] of [
      [0.12, 0.12],
      [0.88, 0.88],
    ] as const) {
      prism(g, b.x + dx - 0.03, b.y + dy - 0.03, 0.06, 0.06, 10, 0xe8e4dc);
      const c = pt(b.x + dx, b.y + dy, 15);
      g.circle(c[0]!, c[1]!, 5).fill({ color: env.winter ? 0xdfe6ea : 0x6a9a48 });
    }
  },

  bridge: (g, b) => {
    // Tablier de planches sur pilotis, garde-corps.
    for (const [dx, dy] of [
      [0.1, 0.1],
      [0.8, 0.1],
      [0.1, 0.8],
      [0.8, 0.8],
    ] as const)
      prism(g, b.x + dx, b.y + dy, 0.1, 0.1, 6, DARK_WOOD, -4);
    prism(g, b.x, b.y, 1, 1, 2, WOOD, 2);
    prism(g, b.x, b.y, 1, 0.06, 6, DARK_WOOD, 4);
    prism(g, b.x, b.y + 0.94, 1, 0.06, 6, DARK_WOOD, 4);
  },

  palisade: (g, b) => {
    // Pieux taillés en pointe.
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if ((i + j) % 2) continue;
        const x = b.x + 0.12 + i * 0.32;
        const y = b.y + 0.12 + j * 0.32;
        prism(g, x, y, 0.14, 0.14, 18, WOOD);
        pyramidRoof(g, x, y, 0.14, 0.14, 18, 6, DARK_WOOD);
      }
    }
  },

  stone_wall: (g, b, env) => {
    prism(g, b.x + 0.05, b.y + 0.05, 0.9, 0.9, 20, STONE);
    // Créneaux.
    for (const [dx, dy] of [
      [0.05, 0.05],
      [0.65, 0.05],
      [0.05, 0.65],
      [0.65, 0.65],
    ] as const)
      prism(g, b.x + dx, b.y + dy, 0.3, 0.3, 6, env.winter ? 0xe8ecee : 0x8a8880, 20);
  },

  wall_gate: (g, b) => {
    prism(g, b.x, b.y, 0.25, 0.25, 30, STONE);
    prism(g, b.x + 0.75, b.y + 0.75, 0.25, 0.25, 30, STONE);
    prism(g, b.x, b.y, 1, 1, 6, DARK_WOOD, 30);
    flat(g, b.x + 0.25, b.y + 0.25, 0.5, 0.5, 0x8a7a5a);
  },

  watch_tower: (g, b, env) => {
    prism(g, b.x + 0.4, b.y + 0.4, 1.2, 1.2, 46, STONE);
    prism(g, b.x + 0.3, b.y + 0.3, 1.4, 1.4, 8, WOOD, 46);
    pyramidRoof(g, b.x + 0.25, b.y + 0.25, 1.5, 1.5, 54, 18, roofColor(0x5a3a2a, env));
  },

  vegetable_farm: (g, b, env) => {
    flat(g, b.x + 0.05, b.y + 0.05, 2.9, 2.9, env.winter ? 0xe5ebee : 0x6a4a2e);
    // Rangs de carottes, oignons et choux.
    const rows = [0x5aa040, 0x8ac050, 0x3f7f3a];
    for (let i = 0; i < 6; i++) {
      for (let j = 0; j < 5; j++) {
        const p = pt(b.x + 0.4 + j * 0.45, b.y + 0.3 + i * 0.42, 1);
        g.circle(p[0]!, p[1]!, 3).fill({ color: env.winter ? 0xdfe6ea : rows[i % 3]! });
      }
    }
    longhouse(g, b.x + 2.2, b.y + 2.2, 0.7, 0.7, 6, 8, WOOD, TURF, env);
  },

  horse_farm: (g, b, env) => {
    flat(g, b.x + 0.05, b.y + 0.05, 2.9, 2.9, env.winter ? 0xe5ebee : 0x8aa858);
    longhouse(g, b.x + 0.2, b.y + 0.2, 1.4, 1.0, 10, 14, WOOD, TURF, env);
    // Chevaux dans le pré.
    for (let i = 0; i < 3; i++) {
      const p = pt(b.x + 0.8 + i * 0.7, b.y + 1.9 + (i % 2) * 0.4, 6);
      const c = [0x6a3a1a, 0x2a2a2a, 0xc8a878][i]!;
      g.ellipse(p[0]!, p[1]!, 7, 4).fill({ color: c });
      g.poly([
        p[0]! + 5,
        p[1]! - 2,
        p[0]! + 11,
        p[1]! - 9,
        p[0]! + 13,
        p[1]! - 6,
        p[0]! + 7,
        p[1]!,
      ]).fill({ color: c });
      for (const dx of [-5, -2, 2, 5]) g.rect(p[0]! + dx, p[1]! + 2, 1.4, 5).fill({ color: c });
    }
    for (let i = 0; i < 6; i++)
      prism(g, b.x + 0.1 + i * 0.55, b.y + 2.85, 0.05, 0.05, 7, DARK_WOOD);
  },

  stall_wool: (g, b, env) => stall(g, b, env, 0x2f5a8a, 0xe8e0d0),
  stall_oil: (g, b, env) => stall(g, b, env, 0x3d5a2e, 0x6a5a3a),
  stall_mead: (g, b, env) => stall(g, b, env, 0xb8322a, 0xd9a441),
  stall_weapons: (g, b, env) => stall(g, b, env, 0x4a4a52, 0x8a9aa8),
  stall_horses: (g, b, env) => stall(g, b, env, 0x9a6a2a, 0x8a5a3a),
  goat_farm: (g, b, env) => {
    flat(g, b.x + 0.05, b.y + 0.05, 1.9, 1.9, env.winter ? 0xe5ebee : 0x9aa860);
    longhouse(g, b.x + 0.2, b.y + 0.2, 1.0, 0.8, 8, 12, WOOD, TURF, env);
    // Chèvres dans l'enclos.
    for (let i = 0; i < 4; i++) {
      const p = pt(b.x + 0.4 + (i % 2) * 0.9, b.y + 1.3 + Math.floor(i / 2) * 0.35, 4);
      g.ellipse(p[0]!, p[1]!, 5, 3).fill({ color: i % 2 ? 0xf0ece4 : 0x8a6a4a });
      g.circle(p[0]! + 5, p[1]! - 3, 2).fill({ color: i % 2 ? 0xf0ece4 : 0x8a6a4a });
    }
    for (let i = 0; i < 4; i++) prism(g, b.x + 0.1 + i * 0.6, b.y + 1.85, 0.06, 0.06, 6, DARK_WOOD);
  },

  apple_orchard: (g, b, env) => {
    flat(g, b.x + 0.05, b.y + 0.05, 1.9, 1.9, env.winter ? 0xe5ebee : 0x86a850);
    for (let i = 0; i < 4; i++) {
      const tx = b.x + 0.5 + (i % 2) * 0.9;
      const ty = b.y + 0.5 + Math.floor(i / 2) * 0.9;
      prism(g, tx - 0.04, ty - 0.04, 0.08, 0.08, 8, 0x5a3d26);
      const c = pt(tx, ty, 16);
      g.circle(c[0]!, c[1]!, 9).fill({ color: env.winter ? 0xd8e0e4 : 0x4f8a3a });
      if (!env.winter) {
        for (let k = 0; k < 4; k++)
          g.circle(c[0]! - 5 + k * 3.5, c[1]! - 2 + (k % 2) * 4, 1.6).fill({ color: 0xd03a2a });
      }
    }
  },

  sanctuary_odin: (g, b, env) => sanctuary(g, b, 0x4a3020, 0x2e2a30, 0x8fb6d9, env),
  sanctuary_thor: (g, b, env) => sanctuary(g, b, 0x5e3020, 0x2a2626, 0xe0c040, env),
  sanctuary_freyja: (g, b, env) => sanctuary(g, b, 0x6e4a2c, 0x34522a, 0xd98aa8, env),

  guard_post: (g, b, env) => {
    prism(g, b.x + 0.15, b.y + 0.15, 0.7, 0.7, 30, WOOD);
    prism(g, b.x + 0.08, b.y + 0.08, 0.84, 0.84, 4, DARK_WOOD, 30);
    pyramidRoof(g, b.x + 0.05, b.y + 0.05, 0.9, 0.9, 34, 12, roofColor(0x6a3a2a, env));
    const top = pt(b.x + 0.5, b.y + 0.5, 46);
    g.rect(top[0]! - 0.5, top[1]! - 10, 1.5, 10).fill({ color: DARK_WOOD });
    g.poly([top[0]! + 1, top[1]! - 10, top[0]! + 9, top[1]! - 7, top[0]! + 1, top[1]! - 4]).fill({
      color: 0xb5402e,
    });
  },

  warrior_hall: (g, b, env) => {
    longhouse(g, b.x + 0.1, b.y + 0.4, 2.8, 2.0, 14, 22, 0x4a3020, 0x4a4a4a, env);
    // Boucliers peints le long du mur.
    const colors = [0xb5402e, 0xe8d8b0, 0x2f5a8a, 0xd9a441];
    for (let i = 0; i < 5; i++) {
      const p = pt(b.x + 0.4 + i * 0.5, b.y + 2.4, 7);
      g.circle(p[0]!, p[1]!, 4)
        .fill({ color: colors[i % colors.length]! })
        .stroke({ width: 1, color: 0x2a1a10 });
    }
    prism(g, b.x + 0.15, b.y + 0.05, 0.5, 0.35, 6, STONE);
  },
  hall_sigurd: (g, b, env) => heroHall(g, b, 0x7a2a1a, 0xd9a441, env),
  hall_brynhild: (g, b, env) => heroHall(g, b, 0xe8e0d0, 0x8fb6d9, env),
  hall_beowulf: (g, b, env) => heroHall(g, b, 0x3a5a2a, 0xc0c8d0, env),
  hall_ragnar: (g, b, env) => heroHall(g, b, 0x2f5a8a, 0xe8d8b0, env),
};

/** Halle de héros : grande maison longue, bannière à ses couleurs et trophées. */
function heroHall(g: Graphics, b: Building, banner: number, accent: number, env: DrawEnv): void {
  flat(g, b.x + 0.05, b.y + 0.05, 2.9, 2.9, env.winter ? 0xe5ebee : 0x8a7a5a);
  longhouse(g, b.x + 0.2, b.y + 0.35, 2.6, 1.9, 15, 24, 0x4a2e1a, 0x5a4a3a, env);
  for (let i = 0; i < 4; i++) {
    const p = pt(b.x + 0.5 + i * 0.6, b.y + 2.3, 8);
    g.circle(p[0]!, p[1]!, 3.5).fill({ color: accent }).stroke({ width: 1, color: 0x2a1a10 });
  }
  // Mât et bannière.
  const base = pt(b.x + 2.7, b.y + 2.7, 0);
  g.rect(base[0]! - 1, base[1]! - 52, 2, 52).fill({ color: DARK_WOOD });
  g.poly([
    base[0]! + 1,
    base[1]! - 52,
    base[0]! + 16,
    base[1]! - 47,
    base[0]! + 1,
    base[1]! - 40,
  ]).fill({
    color: banner,
  });
}

/** Église en bois debout (stavkirke) : trois étages de toits pointus. */
function staveChurch(
  g: Graphics,
  b: Building,
  wall: number,
  roof: number,
  accent: number,
  env: DrawEnv,
): void {
  const r = roofColor(roof, env);
  flat(g, b.x + 0.05, b.y + 0.05, 2.9, 2.9, env.winter ? 0xe5ebee : 0x7d8a5a);
  prism(g, b.x + 0.4, b.y + 0.4, 2.2, 2.2, 12, wall);
  pyramidRoof(g, b.x + 0.3, b.y + 0.3, 2.4, 2.4, 12, 10, r);
  prism(g, b.x + 0.85, b.y + 0.85, 1.3, 1.3, 12, shade(wall, 1.1), 16);
  pyramidRoof(g, b.x + 0.75, b.y + 0.75, 1.5, 1.5, 28, 10, r);
  prism(g, b.x + 1.2, b.y + 1.2, 0.6, 0.6, 10, shade(wall, 1.2), 34);
  pyramidRoof(g, b.x + 1.12, b.y + 1.12, 0.76, 0.76, 44, 22, r);
  // Têtes de dragon et symbole du dieu.
  for (const [dx, dy] of [
    [0.3, 2.7],
    [2.7, 2.7],
    [2.7, 0.3],
  ] as const) {
    const p = pt(b.x + dx, b.y + dy, 12);
    g.circle(p[0]!, p[1]! - 2, 2.5).fill({ color: accent });
  }
  const spire = pt(b.x + 1.5, b.y + 1.5, 68);
  g.circle(spire[0]!, spire[1]!, 3.5).fill({ color: accent });
}

/** Part bâtie d'un sanctuaire (0–1). */
function builtShare(b: Building, env: DrawEnv): number {
  const rule = getBuildingRule(env.rules, b.type).sanctuary;
  if (!rule) return 1;
  const total = Object.values(rule.materials).reduce((s, n) => s + (n ?? 0), 0);
  return total > 0 ? 1 - sanctuaryRemaining(b, env.rules) / total : 1;
}

/** Échafaudage de perches autour d'un chantier. */
function scaffold(g: Graphics, b: Building, height: number): void {
  const n = b.size * 2;
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * (b.size - 0.4) + 0.2;
    for (const [x, y] of [
      [b.x + t, b.y + b.size - 0.2],
      [b.x + b.size - 0.2, b.y + t],
    ] as const) {
      prism(g, x, y, 0.05, 0.05, height, 0x8a6a40);
    }
  }
}

/**
 * Sanctuaire (4×4), dessiné selon l'avancement du chantier : fondations, murs
 * de pierre, charpente, puis grande église en bois debout avec l'idole du dieu.
 */
function sanctuary(
  g: Graphics,
  b: Building,
  wall: number,
  roof: number,
  accent: number,
  env: DrawEnv,
): void {
  const share = builtShare(b, env);
  flat(g, b.x + 0.05, b.y + 0.05, 3.9, 3.9, env.winter ? 0xe5ebee : 0x8a8a7a);
  // Socle de pierre (toujours visible dès le début du chantier).
  prism(g, b.x + 0.3, b.y + 0.3, 3.4, 3.4, 2 + Math.min(1, share * 4) * 4, 0x9a9488);
  if (share < 0.25) {
    // Fondations : blocs épars.
    for (let i = 0; i < 6; i++) {
      prism(
        g,
        b.x + 0.5 + (i % 3) * 1.0,
        b.y + 0.6 + Math.floor(i / 3) * 1.6,
        0.4,
        0.3,
        3,
        0xb0a898,
        6,
      );
    }
    scaffold(g, b, 10);
    return;
  }
  if (share < 0.6) {
    // Murs qui montent.
    const h = 6 + ((share - 0.25) / 0.35) * 14;
    prism(g, b.x + 0.7, b.y + 0.7, 2.6, 2.6, h, wall, 6);
    scaffold(g, b, h + 8);
    return;
  }
  const r = roofColor(roof, env);
  prism(g, b.x + 0.7, b.y + 0.7, 2.6, 2.6, 20, wall, 6);
  if (share < 1) {
    // Charpente : premier toit seulement.
    pyramidRoof(g, b.x + 0.55, b.y + 0.55, 2.9, 2.9, 26, 12, r);
    scaffold(g, b, 40);
    return;
  }
  pyramidRoof(g, b.x + 0.55, b.y + 0.55, 2.9, 2.9, 26, 12, r);
  prism(g, b.x + 1.2, b.y + 1.2, 1.6, 1.6, 14, shade(wall, 1.1), 34);
  pyramidRoof(g, b.x + 1.1, b.y + 1.1, 1.8, 1.8, 48, 12, r);
  prism(g, b.x + 1.65, b.y + 1.65, 0.7, 0.7, 10, shade(wall, 1.2), 56);
  pyramidRoof(g, b.x + 1.55, b.y + 1.55, 0.9, 0.9, 66, 24, r);
  const spire = pt(b.x + 2, b.y + 2, 92);
  g.circle(spire[0]!, spire[1]!, 4.5).fill({ color: accent });
  // Braseros allumés aux coins.
  for (const [dx, dy] of [
    [0.35, 3.65],
    [3.65, 3.65],
    [3.65, 0.35],
  ] as const) {
    const p = pt(b.x + dx, b.y + dy, 8);
    g.circle(p[0]!, p[1]! - 2, 3).fill({ color: 0xffa030 });
  }
}

export function drawBuilding(g: Graphics, b: Building, env: DrawEnv): void {
  if (isRoadType(env.rules, b.type) || getBuildingRule(env.rules, b.type).wall)
    return drawBuildingAtGround(g, b, env);
  // Bâtiment posé de niveau : tout son dessin à la hauteur de son emprise.
  setFixedHeight(heightAt(b.x, b.y));
  try {
    drawBuildingAtGround(g, b, env);
  } finally {
    setFixedHeight(null);
  }
}

function drawBuildingAtGround(g: Graphics, b: Building, env: DrawEnv): void {
  if (b.type === env.rules.roadBuildingId) return paintBuilding(g, b, env);
  castShadow(g, b);
  const k = b.rotation ?? 0;
  if ((viewRotation() + k) % 4 === 0) return paintBuilding(g, b, env);
  // Vu sous un autre angle : rotation propre du bâtiment autour de son centre,
  // puis tri des morceaux et retrait des faces qui tournent le dos.
  setLocalRotation(k, b.x + b.size / 2, b.y + b.size / 2);
  try {
    paintRecorded(g, (rg) => paintBuilding(rg, b, env));
  } finally {
    setLocalRotation(0);
  }
}

function paintBuilding(g: Graphics, b: Building, env: DrawEnv): void {
  if (isEliteHouse(b, env.rules)) {
    const tier = Math.max(0, b.level - firstEliteLevel(env.rules));
    MANORS[Math.min(tier, MANORS.length - 1)]!(g, b, env);
    return;
  }
  if (b.type === env.houseId) {
    if (b.residents === 0) {
      // Parcelle vide en attente de colons.
      flat(g, b.x + 0.15, b.y + 0.15, 1.7, 1.7, 0x9a7a52);
      prism(g, b.x + 0.4, b.y + 0.5, 0.5, 0.2, 3, WOOD);
      return;
    }
    const painter = HOUSES[Math.min(b.level, HOUSES.length - 1)] ?? HOUSES[0]!;
    painter(g, b, env);
    return;
  }
  const painter = PAINTERS[b.type];
  if (!painter) {
    prism(g, b.x + 0.1, b.y + 0.1, b.size - 0.2, b.size - 0.2, 14, 0xb0b0b0);
    return;
  }
  painter(g, b, env);
  if (b.type === "market") marketBaskets(g, b, env);
}

/** Domaines de notables (3×3) : ferme seigneuriale, grand domaine, hof de jarl. */
const MANORS: Painter[] = [
  (g, b, env) => {
    flat(g, b.x + 0.05, b.y + 0.05, 2.9, 2.9, env.winter ? 0xe5ebee : 0x6f9a4a);
    longhouse(g, b.x + 0.3, b.y + 0.3, 2.2, 1.4, 13, 20, 0x6b4426, TURF, env);
    longhouse(g, b.x + 1.9, b.y + 1.9, 0.9, 0.8, 7, 10, WOOD, THATCH, env);
    fence(g, b, env);
  },
  (g, b, env) => {
    flat(g, b.x + 0.05, b.y + 0.05, 2.9, 2.9, env.winter ? 0xe5ebee : 0x6f9a4a);
    longhouse(g, b.x + 0.25, b.y + 0.25, 2.4, 1.5, 15, 24, 0x5a3a22, 0x8a3a2a, env);
    longhouse(g, b.x + 1.8, b.y + 1.85, 1.0, 0.9, 8, 11, WOOD, TURF, env, false);
    const tip = pt(b.x + 2.65, b.y + 1.0, 15 + 24);
    g.circle(tip[0]!, tip[1]!, 3).fill({ color: GOLD });
    fence(g, b, env);
  },
  (g, b, env) => {
    flat(g, b.x + 0.05, b.y + 0.05, 2.9, 2.9, env.winter ? 0xe5ebee : 0x6f9a4a);
    longhouse(g, b.x + 0.2, b.y + 0.2, 2.6, 1.6, 18, 28, 0x4a2e1a, 0x8a3a2a, env);
    longhouse(g, b.x + 1.75, b.y + 1.9, 1.1, 0.95, 9, 12, 0x5a3a22, 0x8a3a2a, env, false);
    for (const p of [pt(b.x + 0.2, b.y + 1.0, 46), pt(b.x + 2.8, b.y + 1.0, 46)]) {
      g.circle(p[0]!, p[1]!, 3.5).fill({ color: GOLD });
    }
    const top = pt(b.x + 0.3, b.y + 2.7, 0);
    g.rect(top[0]! - 0.8, top[1]! - 34, 2, 34).fill({ color: DARK_WOOD });
    g.poly([top[0]! + 1, top[1]! - 34, top[0]! + 13, top[1]! - 30, top[0]! + 1, top[1]! - 26]).fill(
      { color: GOLD },
    );
    fence(g, b, env);
  },
  // Niveau 4 : râteliers d'armes et boucliers devant la halle.
  (g, b, env) => {
    MANORS[2]!(g, b, env);
    for (let i = 0; i < 3; i++) {
      const p = pt(b.x + 0.5 + i * 0.35, b.y + 2.3, 8);
      g.circle(p[0]!, p[1]!, 4).fill({ color: [0xb8322a, 0x2f5a8a, 0xd9a441][i]! });
      g.circle(p[0]!, p[1]!, 1.2).fill({ color: 0xc0c8d0 });
    }
  },
  // Niveau 5 : écurie et cheval.
  (g, b, env) => {
    MANORS[3]!(g, b, env);
    const p = pt(b.x + 1.4, b.y + 2.5, 5);
    g.ellipse(p[0]!, p[1]!, 7, 4).fill({ color: 0x6a3a1a });
    g.poly([
      p[0]! + 5,
      p[1]! - 2,
      p[0]! + 11,
      p[1]! - 9,
      p[0]! + 13,
      p[1]! - 6,
      p[0]! + 7,
      p[1]!,
    ]).fill({ color: 0x6a3a1a });
  },
  // Niveau 6 : domaine royal, toits dorés et table de festin.
  (g, b, env) => {
    MANORS[4]!(g, b, env);
    prism(g, b.x + 2.0, b.y + 0.4, 0.8, 0.3, 4, DARK_WOOD);
    for (let i = 0; i < 3; i++) {
      const p = pt(b.x + 2.15 + i * 0.25, b.y + 0.55, 5);
      g.circle(p[0]!, p[1]!, 2).fill({ color: [0xd03a2a, 0xe0c040, 0x8a5a3a][i]! });
    }
    const crown = pt(b.x + 1.5, b.y + 1.0, 50);
    g.circle(crown[0]!, crown[1]!, 4).fill({ color: GOLD });
  },
];

/** Étal du Torg : table chargée de marchandises sous un auvent coloré. */
function stall(g: Graphics, b: Building, env: DrawEnv, awning: number, goods: number): void {
  flat(g, b.x + 0.05, b.y + 0.05, 0.9, 0.9, env.winter ? 0xdfe3e5 : 0xb0a488);
  prism(g, b.x + 0.2, b.y + 0.3, 0.6, 0.4, 6, WOOD);
  for (let i = 0; i < 3; i++) {
    const p = pt(b.x + 0.32 + i * 0.18, b.y + 0.5, 7);
    g.circle(p[0]!, p[1]!, 2.4).fill({ color: goods });
  }
  for (const [dx, dy] of [
    [0.15, 0.2],
    [0.8, 0.75],
  ] as const)
    prism(g, b.x + dx, b.y + dy, 0.05, 0.05, 14, DARK_WOOD);
  gableRoof(g, b.x + 0.1, b.y + 0.15, 0.8, 0.7, 14, 5, roofColor(awning, env), awning, true);
}

/** Palissade basse autour d'un domaine. */
function fence(g: Graphics, b: Building, env: DrawEnv): void {
  const color = env.winter ? 0x8a7a6a : DARK_WOOD;
  for (let i = 0; i < 6; i++) {
    prism(g, b.x + 0.1 + i * 0.5, b.y + 2.85, 0.06, 0.06, 5, color);
    prism(g, b.x + 2.85, b.y + 0.1 + i * 0.5, 0.06, 0.06, 5, color);
  }
}

/** Hauteur approximative du toit (pour placer fumées et marqueurs). */
export function roofHeight(b: Building, rules: Rules): number {
  if (isEliteHouse(b, rules)) return 40;
  if (isHouse(b, rules)) return [19, 24, 28, 30, 33, 39, 43][b.level] ?? 20;
  return (
    {
      guard_post: 46,
      mead_hall: 38,
      temple_odin: 66,
      temple_thor: 66,
      temple_tyr: 66,
      sanctuary_tyr: 96,
      temple_njord: 66,
      sanctuary_njord: 96,
      temple_frigg: 66,
      sanctuary_frigg: 96,
      temple_heimdall: 66,
      sanctuary_heimdall: 96,
      temple_skadi: 66,
      sanctuary_skadi: 96,
      goat_farm: 22,
      caravan_post: 24,
      vegetable_farm: 14,
      horse_farm: 26,
      palisade: 24,
      stone_wall: 26,
      wall_gate: 36,
      watch_tower: 72,
      avenue: 16,
      bridge: 8,
      apple_orchard: 24,
      torg: 26,
      temple_freyja: 66,
      sanctuary_odin: 96,
      sanctuary_thor: 96,
      sanctuary_freyja: 96,
      hall_sigurd: 40,
      hall_brynhild: 40,
      hall_beowulf: 40,
      hall_ragnar: 40,
      shipyard: 40,
      royal_hall: 48,
      watch_house: 30,
      skald_hall: 40,
      skald_school: 26,
      rune_school: 26,
      thing_stone: 28,
      training_yard: 22,
      games_field: 26,
      sauna: 26,
    }[b.type] ?? 24
  );
}

/** Paniers garnis sur les étals du marché (selon sa réserve de nourriture). */
export function marketBaskets(g: Graphics, b: Building, env: DrawEnv): void {
  const supply = getBuildingRule(env.rules, b.type).supply;
  if (!supply) return;
  const n = Math.round(((b.goods.food ?? 0) / supply.capacity) * 8);
  // Les étals suivent l'orientation du bâtiment.
  setLocalRotation(b.rotation ?? 0, b.x + b.size / 2, b.y + b.size / 2);
  for (let i = 0; i < n; i++) {
    cylinder(
      g,
      b.x + 0.3 + (i % 4) * 0.45,
      b.y + 0.95 + Math.floor(i / 4) * 0.12,
      0.1,
      3,
      0xc9a45c,
      5,
    );
  }
  setLocalRotation(0);
}
