/**
 * Générateur pseudo-aléatoire déterministe (mulberry32).
 *
 * L'état tient dans un entier 32 bits stocké dans le GameState : deux machines
 * qui partent du même état obtiennent exactement la même suite de tirages.
 * C'est la condition du multijoueur en lockstep et des replays.
 */

export interface RngHolder {
  rngState: number;
}

/** Avance le générateur et renvoie un entier 32 bits non signé. */
export function nextUint32(holder: RngHolder): number {
  holder.rngState = (holder.rngState + 0x6d2b79f5) >>> 0;
  let t = holder.rngState;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return (t ^ (t >>> 14)) >>> 0;
}

/** Entier uniforme dans [0, max[. */
export function nextInt(holder: RngHolder, max: number): number {
  if (max <= 0) return 0;
  return nextUint32(holder) % max;
}

/** Vrai avec une probabilité de `perMille` / 1000. */
export function chancePerMille(holder: RngHolder, perMille: number): boolean {
  return nextInt(holder, 1000) < perMille;
}

/** Vrai avec une probabilité de `perTenThousand` / 10 000. */
export function chancePerTenThousand(holder: RngHolder, perTenThousand: number): boolean {
  return nextInt(holder, 10_000) < perTenThousand;
}

/** Transforme une graine quelconque en état initial non nul. */
export function seedToRngState(seed: number): number {
  const s = seed >>> 0;
  return s === 0 ? 0x9e3779b9 : s;
}
