/**
 * Musique et bruitages générés par le navigateur (Web Audio), sans fichier :
 * un bourdon grave façon vielle, une lyre qui improvise sur une gamme
 * nordique (ré dorien), un tambour lent ; des bruitages pour les grands
 * événements (cor d'alerte, effondrement, incendie, fête, victoire).
 *
 * Le son ne démarre qu'après un premier geste du joueur (règle des navigateurs).
 */

import type { GameEvent } from "@odin/core";

const KEY = "odin.audio";
/** Ré dorien, sur deux octaves (Hz). */
const SCALE = [146.83, 164.81, 174.61, 196.0, 220.0, 246.94, 261.63, 293.66, 329.63, 349.23, 392.0];

export class GameAudio {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private music: GainNode | null = null;
  private timer: number | null = null;
  private step = 0;
  private note = 4;
  enabled: boolean;

  constructor() {
    this.enabled = localStorage.getItem(KEY) !== "off";
    const unlock = (): void => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      if (this.enabled) this.start();
    };
    window.addEventListener("pointerdown", unlock);
    window.addEventListener("keydown", unlock);
  }

  /** Active ou coupe le son ; renvoie le nouvel état. */
  toggle(): boolean {
    this.enabled = !this.enabled;
    localStorage.setItem(KEY, this.enabled ? "on" : "off");
    if (this.enabled) this.start();
    else this.stop();
    return this.enabled;
  }

  private start(): void {
    if (!this.ctx) {
      this.ctx = new AudioContext();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.5;
      this.master.connect(this.ctx.destination);
      this.music = this.ctx.createGain();
      this.music.gain.value = 0.35;
      this.music.connect(this.master);
      this.drone();
    }
    void this.ctx.resume();
    if (this.timer === null) this.timer = window.setInterval(() => this.beat(), 600);
  }

  private stop(): void {
    if (this.timer !== null) window.clearInterval(this.timer);
    this.timer = null;
    void this.ctx?.suspend();
  }

  /** Bourdon : ré grave et sa quinte, qui respirent lentement. */
  private drone(): void {
    const ctx = this.ctx!;
    for (const [freq, level] of [
      [73.42, 0.16],
      [110.0, 0.08],
    ] as const) {
      const osc = ctx.createOscillator();
      osc.type = "sawtooth";
      osc.frequency.value = freq;
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 380;
      const gain = ctx.createGain();
      gain.gain.value = level;
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.07;
      const depth = ctx.createGain();
      depth.gain.value = level * 0.5;
      lfo.connect(depth).connect(gain.gain);
      osc.connect(filter).connect(gain).connect(this.music!);
      osc.start();
      lfo.start();
    }
  }

  /** Une pulsation : tambour sur les temps forts, lyre de temps en temps. */
  private beat(): void {
    const ctx = this.ctx;
    if (!ctx || !this.music) return;
    const t = ctx.currentTime + 0.02;
    if (this.step % 8 === 0) this.drum(t, 0.5);
    else if (this.step % 8 === 5) this.drum(t, 0.25);
    if (Math.random() < 0.55) {
      // Marche mélodique : petits pas dans la gamme, parfois un saut.
      const move =
        Math.random() < 0.15 ? (Math.random() < 0.5 ? -3 : 3) : Math.floor(Math.random() * 3) - 1;
      this.note = Math.max(0, Math.min(SCALE.length - 1, this.note + move));
      this.pluck(SCALE[this.note]!, t, 0.22);
      if (Math.random() < 0.2) this.pluck(SCALE[Math.max(0, this.note - 2)]!, t + 0.01, 0.12);
    }
    this.step++;
  }

  /** Corde pincée (lyre) : triangle bref, filtré. */
  private pluck(freq: number, t: number, level: number, out: AudioNode = this.music!): void {
    const ctx = this.ctx!;
    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.value = freq;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(level, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 1.6);
    osc.connect(gain).connect(out);
    osc.start(t);
    osc.stop(t + 1.7);
  }

  /** Tambour sur cadre : sinus grave qui chute. */
  private drum(t: number, level: number, out: AudioNode = this.music!): void {
    const ctx = this.ctx!;
    const osc = ctx.createOscillator();
    osc.frequency.setValueAtTime(110, t);
    osc.frequency.exponentialRampToValueAtTime(45, t + 0.25);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(level, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
    osc.connect(gain).connect(out);
    osc.start(t);
    osc.stop(t + 0.45);
  }

  /** Bruit blanc filtré (feu, éboulement). */
  private noise(t: number, duration: number, freq: number, level: number): void {
    const ctx = this.ctx!;
    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * duration), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = freq;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(level, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
    src.connect(filter).connect(gain).connect(this.master!);
    src.start(t);
  }

  /** Cor de guerre : deux notes graves et cuivrées. */
  private horn(t: number): void {
    const ctx = this.ctx!;
    for (const [freq, at, len] of [
      [98, 0, 0.9],
      [146.83, 0.9, 1.4],
    ] as const) {
      const osc = ctx.createOscillator();
      osc.type = "sawtooth";
      osc.frequency.value = freq;
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 700;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, t + at);
      gain.gain.linearRampToValueAtTime(0.3, t + at + 0.15);
      gain.gain.linearRampToValueAtTime(0, t + at + len);
      osc.connect(filter).connect(gain).connect(this.master!);
      osc.start(t + at);
      osc.stop(t + at + len + 0.05);
    }
  }

  /** Bruitage d'un événement de jeu. */
  play(events: readonly GameEvent[]): void {
    const ctx = this.ctx;
    if (!ctx || !this.enabled || ctx.state !== "running") return;
    const t = ctx.currentTime + 0.02;
    const types = new Set(events.map((e) => e.type));
    if (types.has("invasionWarning") || types.has("monsterAppeared")) this.horn(t);
    if (types.has("collapse")) {
      this.noise(t, 1.2, 300, 0.5);
      this.drum(t, 0.6, this.master!);
    }
    if (types.has("fire")) this.noise(t, 1.5, 1800, 0.25);
    if (types.has("victory") || types.has("sanctuaryCompleted")) {
      [0, 2, 4, 7].forEach((n, i) => this.pluck(SCALE[n]! * 2, t + i * 0.15, 0.3, this.master!));
    }
  }

  /** Petit « toc » de construction. */
  build(): void {
    const ctx = this.ctx;
    if (!ctx || !this.enabled || ctx.state !== "running") return;
    this.drum(ctx.currentTime + 0.01, 0.3, this.master!);
  }
}
