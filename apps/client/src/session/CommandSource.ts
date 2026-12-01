/**
 * Source de commandes : d'où viennent les ordres appliqués à chaque tick.
 *
 * - Solo : LocalCommandSource (immédiat).
 * - Multijoueur (plus tard) : NetworkCommandSource, qui envoie les ordres au
 *   serveur et ne libère un tick qu'une fois les ordres de tous reçus.
 *
 * Le reste du client ne connaît que cette interface.
 */

import type { Command } from "@odin/core";

export interface CommandSource {
  /** Le joueur local émet un ordre (sera appliqué à un tick futur). */
  submit(command: Command, currentTick: number): void;
  /** Le tick peut-il être calculé ? (en réseau : ordres de tous les joueurs reçus) */
  isTickReady(tick: number): boolean;
  /** Ordres à appliquer au tick donné, dans l'ordre canonique. */
  takeCommandsForTick(tick: number): Command[];
}
