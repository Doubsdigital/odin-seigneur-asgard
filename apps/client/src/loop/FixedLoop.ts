/**
 * Boucle à pas fixe : la simulation avance à un rythme constant (ticks/s),
 * indépendamment des images par seconde de l'écran.
 */

export const BASE_TICKS_PER_SECOND = 10;
const MAX_TICKS_PER_FRAME = 60;

export class FixedLoop {
  /** 0 = pause, 1 = normal, 2/4 = accéléré. */
  speed = 1;
  private accumulator = 0;
  private last = 0;
  private running = false;

  constructor(
    private readonly onTick: () => boolean,
    private readonly onFrame: () => void,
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
    this.onFrame();
    requestAnimationFrame(this.frame);
  };
}
