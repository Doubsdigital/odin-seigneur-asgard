/**
 * Boucle à pas fixe : la simulation avance à un rythme constant (ticks/s),
 * indépendamment des images par seconde de l'écran.
 */

/** Ticks par seconde à la vitesse 100 % (un jour de jeu ≈ 1,25 s, un personnage ≈ 4 cases/s). */
export const BASE_TICKS_PER_SECOND = 16;
const MAX_TICKS_PER_FRAME = 60;

export class FixedLoop {
  /** 0 = pause, 0,1 à 1 = 10 % à 100 %, au-delà = accéléré. */
  speed = 1;
  private accumulator = 0;
  private last = 0;
  private running = false;

  constructor(
    private readonly onTick: () => boolean,
    private readonly onFrame: (alpha: number) => void,
  ) {}

  start(): void {
    this.running = true;
    this.last = performance.now();
    requestAnimationFrame(this.frame);
  }

  stop(): void {
    this.running = false;
  }

  private frame = (now: number): void => {
    if (!this.running) return;
    const elapsed = Math.min(now - this.last, 250);
    this.last = now;

    if (this.speed > 0) {
      this.accumulator += (elapsed / 1000) * BASE_TICKS_PER_SECOND * this.speed;
      let ticks = 0;
      while (this.accumulator >= 1 && ticks < MAX_TICKS_PER_FRAME) {
        if (!this.onTick()) break;
        this.accumulator -= 1;
        ticks++;
      }
      if (ticks === MAX_TICKS_PER_FRAME) this.accumulator = 0;
    }
    // Fraction du prochain tick déjà écoulée : sert à lisser les déplacements.
    this.onFrame(this.speed > 0 ? Math.min(1, this.accumulator) : 0);
    requestAnimationFrame(this.frame);
  };
}
