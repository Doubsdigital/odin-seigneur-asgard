/**
 * @odin/protocol — contrat réseau, prêt pour le multijoueur.
 *
 * Modèle choisi : « lockstep déterministe ». Les joueurs n'échangent que des
 * COMMANDES datées d'un tick ; chaque machine exécute la même simulation.
 * Avantages : très peu de bande passante, triche limitée (le serveur relaie et
 * vérifie), mêmes règles en solo et en ligne.
 *
 * Le solo utilise déjà ce format (source de commandes locale) : le jour où l'on
 * branche le réseau, le reste du jeu ne change pas.
 */

import type { Command } from "@odin/core";

export const PROTOCOL_VERSION = 1;

/** Commande horodatée et attribuée à un joueur. */
export interface ScheduledCommand {
  /** Tick auquel la commande s'applique (avant le calcul de ce tick). */
  tick: number;
  playerId: string;
  /** Numéro d'ordre propre au joueur, pour un tri stable. */
  seq: number;
  command: Command;
}

export type ClientMessage =
  | { t: "hello"; protocol: number; playerName: string }
  | { t: "command"; command: ScheduledCommand }
  | { t: "stateHash"; tick: number; hash: string };

export type ServerMessage =
  | { t: "welcome"; protocol: number; playerId: string; seed: number; startTick: number }
  | { t: "tickCommands"; tick: number; commands: ScheduledCommand[] }
  | { t: "desync"; tick: number }
  | { t: "error"; code: string };

/**
 * Ordre canonique d'application des commandes d'un même tick.
 * Tous les pairs DOIVENT l'utiliser pour rester synchronisés.
 */
export function orderCommands(commands: readonly ScheduledCommand[]): ScheduledCommand[] {
  return [...commands].sort(
    (a, b) =>
      a.tick - b.tick ||
      (a.playerId < b.playerId ? -1 : a.playerId > b.playerId ? 1 : 0) ||
      a.seq - b.seq,
  );
}
