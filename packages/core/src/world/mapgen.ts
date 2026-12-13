/**
 * Génération de carte déterministe à partir d'une graine (calculs entiers) :
 * une côte découpée (mer à l'ouest et au nord, falaises ailleurs), une chaîne
 * de montagnes au nord-est (parfois un volcan), une rivière qui en descend
 * jusqu'à la mer (cascade au pied des montagnes), des prés le long de l'eau,
 * des forêts et des affleurements rocheux.
 *
 * Le bord est reste en terre ferme autour de la route d'entrée, et une partie
 * du bord sud aussi, pour la route de sortie.
 */

import { nextInt } from "../rng";
import type { RngHolder } from "../rng";
import { TERRAIN } from "../state";
import type { Terrain } from "../state";

/** Profil lissé (0–1000) le long d'un bord : valeurs aléatoires tous les `step`, interpolées. */
function profile(rng: RngHolder, length: number, step: number): number[] {
  const knots: number[] = [];
  for (let i = 0; i <= Math.ceil(length / step) + 1; i++) knots.push(nextInt(rng, 1001));
  const out: number[] = [];
  for (let i = 0; i < length; i++) {
    const k = Math.floor(i / step);
    const t = i - k * step;
    out.push(Math.floor((knots[k]! * (step - t) + knots[k + 1]! * t) / step));
  }
  return out;
}

/**
 * Types de carte de la partie libre : fjord (côte à l'ouest), intérieur
 * (pas de mer, un lac), archipel (mer profonde et bras de mer), hautes terres
 * (montagnes et rochers partout).
 */
export const MAP_KINDS = ["fjord", "inland", "islands", "highlands"] as const;
export type MapKind = (typeof MAP_KINDS)[number];

export function generateTerrain(
  width: number,
  height: number,
  rng: RngHolder,
  kind: MapKind = "fjord",
): Terrain[] {
  const terrain: Terrain[] = new Array<Terrain>(width * height).fill(TERRAIN.Grass);
  const inside = (x: number, y: number): boolean => x >= 0 && y >= 0 && x < width && y < height;
  const get = (x: number, y: number): Terrain | undefined =>
    inside(x, y) ? terrain[y * width + x] : undefined;
  const set = (x: number, y: number, t: Terrain): void => {
    if (inside(x, y)) terrain[y * width + x] = t;
  };
  const midY = Math.floor(height / 2);
  /** Montagne (la rivière garde son lit : gorge), roche au pied. */
  /** Cases des cols : gardées en herbe (rien ne doit les boucher). */
  const passes: Array<[number, number]> = [];
  const raise = (x: number, y: number, alongX: boolean): void => {
    const t = get(x, y);
    if (t === undefined || t === TERRAIN.Water || t === TERRAIN.Volcano) return;
    set(x, y, TERRAIN.Mountain);
    // Éboulis de part et d'autre de la chaîne seulement (pas dans les cols).
    const sides: ReadonlyArray<readonly [number, number]> = alongX
      ? [
          [0, 1],
          [0, -1],
        ]
      : [
          [1, 0],
          [-1, 0],
        ];
    for (const [dx, dy] of sides) {
      if (get(x + dx, y + dy) === TERRAIN.Grass && nextInt(rng, 100) < 30)
        set(x + dx, y + dy, TERRAIN.Rock);
    }
  };

  // --- Côte : profondeur de mer le long de chaque bord. ---------------------
  const sea = kind === "inland" ? 0 : kind === "islands" ? 2 : 1;
  const west = profile(rng, height, 6).map((n) =>
    sea === 0 ? 0 : sea * 3 + Math.floor((n * 8 * sea) / 1000),
  );
  const north = profile(rng, width, 6).map((n) =>
    sea === 0 ? 0 : sea * 2 + Math.floor((n * 6) / 1000),
  );
  const east = profile(rng, height, 5).map((n, y) =>
    Math.abs(y - midY) <= 4 ? 0 : Math.floor((n * 4) / 1000),
  );
  const south = profile(rng, width, 5).map((n, x) =>
    x >= Math.floor((width * 2) / 3) ? 0 : Math.floor((n * 4) / 1000),
  );
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (x < west[y]! || y < north[x]! || x >= width - east[y]! || y >= height - south[x]!)
        set(x, y, TERRAIN.Water);
    }
  }

  // --- Montagnes au nord-est, roche à leur pied, parfois un volcan. ---------
  const peaks: Array<[number, number, number]> = [];
  const ranges = 3 + nextInt(rng, 3) + (kind === "highlands" ? 5 : 0);
  for (let i = 0; i < ranges; i++) {
    const cx = Math.floor(width / 2) + nextInt(rng, Math.max(1, Math.floor(width / 2) - 5));
    // Hautes terres : des chaînes sur toute la moitié nord, pas seulement au nord-est.
    const cy =
      kind === "highlands" && i >= 3
        ? 3 + nextInt(rng, Math.max(1, midY - 8))
        : 4 + nextInt(rng, Math.max(1, Math.floor(height / 4)));
    const r = 2 + nextInt(rng, 3);
    peaks.push([cx, cy, r]);
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        if (dx * dx + dy * dy > r * r + nextInt(rng, 3)) continue;
        if (get(cx + dx, cy + dy) === TERRAIN.Grass && cy + dy < midY - 5)
          set(cx + dx, cy + dy, TERRAIN.Mountain);
      }
    }
  }
  if (nextInt(rng, 100) < 60) {
    const [vx, vy] = peaks.reduce((a, b) => (b[2] > a[2] ? b : a));
    if (get(vx, vy) === TERRAIN.Mountain) set(vx, vy, TERRAIN.Volcano);
  }
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (get(x, y) !== TERRAIN.Grass) continue;
      const nearMountain =
        get(x + 1, y) === TERRAIN.Mountain ||
        get(x - 1, y) === TERRAIN.Mountain ||
        get(x, y + 1) === TERRAIN.Mountain ||
        get(x, y - 1) === TERRAIN.Mountain;
      if (nearMountain && nextInt(rng, 100) < (kind === "highlands" ? 75 : 55))
        set(x, y, TERRAIN.Rock);
    }
  }

  // --- Rivière : des montagnes jusqu'à la mer de l'ouest. -------------------
  const [sx, sy, sr] = peaks[0]!;
  let x = sx;
  let y = sy + sr + 1;
  const targetY = Math.floor(height / 3) + nextInt(rng, Math.max(1, Math.floor(height / 3)));
  for (let guard = 0; guard < width * 3; guard++) {
    if (!inside(x, y)) break;
    let reachedSea = false;
    for (const [dx, dy] of [
      [0, 0],
      [0, 1],
    ] as const) {
      const t = get(x + dx, y + dy);
      if (t === TERRAIN.Water && x < west[y]! + 1) reachedSea = true;
      if (t !== TERRAIN.Mountain && t !== TERRAIN.Volcano) set(x + dx, y + dy, TERRAIN.Water);
    }
    if (reachedSea || x <= 0) break;
    // Vers l'ouest, en descendant vers la hauteur visée, avec des méandres.
    const roll = nextInt(rng, 10);
    if (roll < 5) x--;
    else if (roll < 8) y += y < targetY ? 1 : y > targetY ? -1 : 0;
    else y += nextInt(rng, 3) - 1;
    y = Math.max(1, Math.min(height - 2, y));
  }

  // --- Chaînes de montagnes (Zeus) : des murs qui ferment des plaines, --------
  // percés de cols étroits où passe une route. ------------------------------
  if (kind !== "islands") {
    const passWidth = (): number => 2 + nextInt(rng, 2);
    // Chaîne nord-sud ; un col sur la ligne de la route d'entrée, un autre au hasard.
    const cx = Math.floor((width * 2) / 5) + nextInt(rng, Math.max(1, Math.floor(width / 6)));
    const wave = profile(rng, height, 7).map((n) => Math.floor((n * 6) / 1000) - 3);
    const otherPass = 4 + nextInt(rng, Math.max(1, height - 8));
    const w1 = passWidth();
    const w2 = passWidth();
    const inPassNS = (y: number): boolean =>
      Math.abs(y - midY) <= Math.floor(w1 / 2) || Math.abs(y - otherPass) <= Math.floor(w2 / 2);
    for (let y = 0; y < height; y++) {
      if (inPassNS(y)) {
        for (let t = -2; t < 5; t++) passes.push([cx + wave[y]! + t, y]);
        continue;
      }
      const thick = 2 + (nextInt(rng, 3) === 0 ? 1 : 0);
      for (let t = 0; t < thick; t++) raise(cx + wave[y]! + t, y, false);
    }
    // Hautes terres : une seconde chaîne est-ouest dans le sud, avec un col.
    if (kind === "highlands") {
      const cy = midY + 6 + nextInt(rng, Math.max(1, Math.floor(height / 5)));
      const waveX = profile(rng, width, 7).map((n) => Math.floor((n * 6) / 1000) - 3);
      const pass = cx + 6 + nextInt(rng, Math.max(1, width - cx - 12));
      const w3 = passWidth();
      for (let x = 0; x < width; x++) {
        if (Math.abs(x - pass) <= Math.floor(w3 / 2)) {
          for (let t = -2; t < 4; t++) passes.push([x, cy + waveX[x]! + t]);
          continue;
        }
        for (let t = 0; t < 2; t++) raise(x, cy + waveX[x]! + t, true);
      }
    }
  }

  // --- Intérieur : un grand lac ; archipel : des bras de mer. ---------------
  if (kind === "inland") {
    const lx = Math.floor(width / 5) + nextInt(rng, Math.max(1, Math.floor(width / 5)));
    const ly = midY + 3 + nextInt(rng, Math.max(1, Math.floor(height / 4)));
    const r = 4 + nextInt(rng, 3);
    for (let dy = -r; dy <= r; dy++)
      for (let dx = -r - 2; dx <= r + 2; dx++)
        if (dx * dx * 2 + dy * dy * 3 <= r * r * 3 + nextInt(rng, 4))
          set(lx + dx, ly + dy, TERRAIN.Water);
  }
  if (kind === "islands") {
    // Bras de mer partant de la côte ouest vers l'intérieur (jamais jusqu'à l'entrée à l'est).
    const arms = 3 + nextInt(rng, 3);
    for (let a = 0; a < arms; a++) {
      let ax = 0;
      let ay = 3 + nextInt(rng, Math.max(1, height - 6));
      const length = Math.floor(width / 3) + nextInt(rng, Math.max(1, Math.floor(width / 4)));
      for (let i = 0; i < length && ax < Math.floor((width * 2) / 3); i++) {
        for (let dy = -1; dy <= 1; dy++)
          for (let dx = -1; dx <= 1; dx++) set(ax + dx, ay + dy, TERRAIN.Water);
        ax++;
        ay = Math.max(2, Math.min(height - 3, ay + nextInt(rng, 3) - 1));
      }
    }
  }

  // --- Forêts et rochers épars. ---------------------------------------------
  scatterClusters(
    rng,
    width,
    height,
    Math.floor((width * height) / 300),
    4,
    TERRAIN.Forest,
    terrain,
    set,
  );
  scatterClusters(
    rng,
    width,
    height,
    Math.floor((width * height) / 900),
    2,
    TERRAIN.Rock,
    terrain,
    set,
  );

  // --- Prés fertiles le long de l'eau douce et de la côte. -------------------
  const nearWater = (px: number, py: number, d: number): boolean => {
    for (let dy = -d; dy <= d; dy++)
      for (let dx = -d; dx <= d; dx++) if (get(px + dx, py + dy) === TERRAIN.Water) return true;
    return false;
  };
  // Peu de zones, mais grandes : de vraies plaines à cultiver.
  const meadows = Math.max(3, Math.floor((width * height) / 900));
  for (let m = 0, tries = 0; m < meadows && tries < meadows * 40; tries++) {
    const cx = nextInt(rng, width);
    const cy = nextInt(rng, height);
    if (get(cx, cy) !== TERRAIN.Grass || !nearWater(cx, cy, 4)) continue;
    m++;
    const r = 4 + nextInt(rng, 3);
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        if (dx * dx + dy * dy > r * r) continue;
        if (get(cx + dx, cy + dy) === TERRAIN.Grass && nextInt(rng, 100) < 97)
          set(cx + dx, cy + dy, TERRAIN.Meadow);
      }
    }
  }
  // Les cols restent dégagés.
  for (const [px, py] of passes) {
    const t = get(px, py);
    if (t !== undefined && t !== TERRAIN.Water) set(px, py, TERRAIN.Grass);
  }
  return terrain;
}

function scatterClusters(
  rng: RngHolder,
  width: number,
  height: number,
  count: number,
  maxRadius: number,
  type: Terrain,
  terrain: Terrain[],
  set: (x: number, y: number, t: Terrain) => void,
): void {
  for (let c = 0; c < count; c++) {
    const cx = nextInt(rng, width);
    const cy = nextInt(rng, height);
    const radius = 1 + nextInt(rng, maxRadius);
    for (let dy = -radius; dy <= radius; dy++) {
      for (let dx = -radius; dx <= radius; dx++) {
        if (dx * dx + dy * dy > radius * radius) continue;
        const x = cx + dx;
        const y = cy + dy;
        if (x < 0 || y < 0 || x >= width || y >= height) continue;
        if (terrain[y * width + x] !== TERRAIN.Grass) continue;
        if (nextInt(rng, 100) < 70) set(x, y, type);
      }
    }
  }
}

/** Plateau : plaine surélevée au milieu d'un anneau de montagnes. */
export interface Plateau {
  x: number;
  y: number;
  /** Rayon de l'anneau de montagnes. */
  r: number;
  /** Direction du col (0 : est, 1 : sud, 2 : ouest, 3 : nord). */
  pass: number;
}

/**
 * Taille un plateau dans le terrain (sauf sur les îles) : un anneau de
 * montagnes ouvert par un col, et une plaine dégagée au milieu, qui sera
 * plus haute que le reste de la carte. Tiré avec son propre hasard.
 */
export function carvePlateau(
  terrain: Terrain[],
  width: number,
  height: number,
  rng: RngHolder,
  kind: MapKind = "fjord",
): Plateau | null {
  if (kind === "islands") return null;
  const margin = 11;
  for (let attempt = 0; attempt < 40; attempt++) {
    const r = 5 + nextInt(rng, 2);
    const cx = margin + nextInt(rng, Math.max(1, width - margin * 2));
    const cy = margin + nextInt(rng, Math.max(1, height - margin * 2));
    // Tout le disque (anneau compris) doit être de la terre.
    let dry = true;
    for (let dy = -r - 3; dy <= r + 3 && dry; dy++)
      for (let dx = -r - 3; dx <= r + 3; dx++) {
        if (dx * dx + dy * dy > (r + 3) * (r + 3)) continue;
        if (terrain[(cy + dy) * width + cx + dx] === TERRAIN.Water) {
          dry = false;
          break;
        }
      }
    if (!dry) continue;
    const pass = nextInt(rng, 4);
    const [px, py] = (
      [
        [1, 0],
        [0, 1],
        [-1, 0],
        [0, -1],
      ] as const
    )[pass]!;
    for (let dy = -r - 2; dy <= r + 2; dy++)
      for (let dx = -r - 2; dx <= r + 2; dx++) {
        const d = Math.sqrt(dx * dx + dy * dy);
        const i = (cy + dy) * width + cx + dx;
        if (d < r - 0.5) {
          // Plaine du plateau : une vallée fertile, abritée par le cirque.
          terrain[i] = TERRAIN.Meadow;
        } else if (d < r + 1.7) {
          // Col de 3 cases de large dans la direction choisie.
          const along = dx * px + dy * py;
          const across = Math.abs(dx * py - dy * px);
          terrain[i] = along > 0 && across <= 1 ? TERRAIN.Grass : TERRAIN.Mountain;
        }
      }
    return { x: cx, y: cy, r, pass };
  }
  return null;
}

/**
 * Relief (comme dans Zeus) : la plaine reste plate, au niveau 0. Le sol ne
 * monte qu'autour des montagnes, en paliers séparés par des pentes rocheuses ;
 * une cuvette encadrée de montagnes devient un haut plateau (on peut y bâtir).
 * Hauteur des coins de case, grille (width + 1) × (height + 1).
 */
export function generateElevation(
  terrain: readonly Terrain[],
  width: number,
  height: number,
  rng: RngHolder,
  kind: MapKind = "fjord",
  plateau: Plateau | null = null,
): number[] {
  const W = width + 1;
  const H = height + 1;
  const max = kind === "islands" ? 1 : kind === "fjord" ? 2 : 3;
  const isPeak = (x: number, y: number): boolean => {
    if (x < 0 || y < 0 || x >= width || y >= height) return false;
    const t = terrain[y * width + x];
    return t === TERRAIN.Mountain || t === TERRAIN.Volcano;
  };
  const isWater = (x: number, y: number): boolean =>
    x >= 0 && y >= 0 && x < width && y < height && terrain[y * width + x] === TERRAIN.Water;
  // Distance (en cases) de chaque case à la montagne la plus proche.
  const dist = new Array<number>(width * height).fill(99);
  const queue: number[] = [];
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++)
      if (isPeak(x, y)) {
        dist[y * width + x] = 0;
        queue.push(y * width + x);
      }
  for (let q = 0; q < queue.length; q++) {
    const i = queue[q]!;
    const x = i % width;
    const y = Math.floor(i / width);
    for (const [dx, dy] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ] as const) {
      const nx = x + dx;
      const ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
      const j = ny * width + nx;
      if (dist[j]! > dist[i]! + 1) {
        dist[j] = dist[i]! + 1;
        queue.push(j);
      }
    }
  }
  // Cuvette : beaucoup de montagnes dans un rayon de 6 cases.
  const R = 6;
  const basin = (x: number, y: number): boolean => {
    let n = 0;
    for (let dy = -R; dy <= R; dy++)
      for (let dx = -R; dx <= R; dx++) if (isPeak(x + dx, y + dy)) n++;
    return n >= 34;
  };
  const jitter = nextInt(rng, 2); // un peu de variété d'une partie à l'autre
  const tileLevel = (x: number, y: number): number => {
    if (x < 0 || y < 0 || x >= width || y >= height || isWater(x, y)) return 0;
    const d = dist[y * width + x]!;
    let h = d === 0 ? 2 : d <= 1 + jitter ? 1 : 0;
    if (d <= 4 && basin(x, y)) h += 1;
    if (plateau) {
      const dx = x - plateau.x;
      const dy = y - plateau.y;
      // Plaine du plateau, plus haute que le reste de la carte.
      if (dx * dx + dy * dy < (plateau.r - 0.5) * (plateau.r - 0.5)) h = Math.max(h, 2);
    }
    return Math.min(max, h);
  };
  const out: number[] = new Array<number>(W * H).fill(0);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      // Un coin prend le niveau le plus bas des cases qui le touchent :
      // les paliers restent plats, la pente se fait sur leur pourtour.
      let h = Infinity;
      for (const [dx, dy] of [
        [0, 0],
        [-1, 0],
        [0, -1],
        [-1, -1],
      ] as const)
        h = Math.min(h, tileLevel(x + dx, y + dy));
      out[y * W + x] = x === 0 || y === 0 || x === W - 1 || y === H - 1 ? 0 : h;
    }
  // Pentes d'un seul niveau : un coin ne dépasse jamais un voisin de plus de 1.
  for (let changed = true; changed;) {
    changed = false;
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        let low = out[y * W + x]!;
        for (let dy = -1; dy <= 1; dy++)
          for (let dx = -1; dx <= 1; dx++) {
            const nx = x + dx;
            const ny = y + dy;
            if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
            low = Math.min(low, out[ny * W + nx]! + 1);
          }
        if (low < out[y * W + x]!) {
          out[y * W + x] = low;
          changed = true;
        }
      }
  }
  return out;
}
