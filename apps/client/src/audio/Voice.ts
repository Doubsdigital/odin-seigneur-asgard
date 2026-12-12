/**
 * Voix des conseillers (comme dans Zeus) : les alertes importantes sont lues à
 * voix haute par la synthèse vocale du navigateur, dans la langue du jeu.
 * Rien n'est téléchargé : on utilise les voix installées sur l'appareil.
 */

import type { GameEvent } from "@odin/core";

const KEY = "odin.voice";

/** Événements assez importants pour qu'un conseiller les annonce. */
const SPOKEN = new Set<GameEvent["type"]>([
  "invasionWarning",
  "invasionRepelled",
  "invasionLost",
  "monsterAppeared",
  "godAttacks",
  "lokiAppeared",
  "famine",
  "fire",
  "collapse",
  "callForHelp",
  "cityRequest",
  "expeditionWon",
  "expeditionLost",
  "sanctuaryCompleted",
  "victory",
  "defeat",
]);

export class AdvisorVoice {
  enabled: boolean;
  private lang = "fr-FR";
  /** Une seule annonce à la fois : on ne fait pas la queue derrière dix incendies. */
  private lastAt = 0;

  constructor() {
    let saved: string | null;
    try {
      saved = localStorage.getItem(KEY);
    } catch {
      saved = null;
    }
    this.enabled = saved === null ? true : saved === "1";
  }

  get available(): boolean {
    return typeof window !== "undefined" && "speechSynthesis" in window;
  }

  setLanguage(locale: string): void {
    this.lang = locale.startsWith("en") ? "en-GB" : "fr-FR";
  }

  toggle(): boolean {
    this.enabled = !this.enabled;
    try {
      localStorage.setItem(KEY, this.enabled ? "1" : "0");
    } catch {
      // Stockage indisponible : le réglage vaut pour la session.
    }
    if (!this.enabled && this.available) window.speechSynthesis.cancel();
    return this.enabled;
  }

  /** Annonce le message d'un événement important. */
  say(event: GameEvent, text: string): void {
    if (!this.enabled || !this.available || !SPOKEN.has(event.type)) return;
    const now = Date.now();
    if (now - this.lastAt < 4000) return;
    this.lastAt = now;
    const u = new SpeechSynthesisUtterance(text.replace(/⛁|⚔️|🆘/gu, ""));
    u.lang = this.lang;
    // Voix grave et posée de vieux conseiller.
    u.pitch = 0.8;
    u.rate = 1;
    const voice = window.speechSynthesis
      .getVoices()
      .find((v) => v.lang.toLowerCase().startsWith(this.lang.slice(0, 2)));
    if (voice) u.voice = voice;
    window.speechSynthesis.speak(u);
  }
}
