/**
 * Session de jeu : relie l'état, les règles et la source de commandes.
 * C'est le seul endroit du client qui appelle `step`.
 */

import { step } from "@odin/core";
import type { Command, CommandError, GameEvent, GameState, Rules } from "@odin/core";
import type { CommandSource } from "./CommandSource";

export interface SessionListener {
  onEvents?(events: GameEvent[]): void;
  onCommandRejected?(error: CommandError): void;
  onStateReplaced?(state: GameState): void;
}

export class GameSession {
  private listeners: SessionListener[] = [];

  constructor(
    public readonly rules: Rules,
    private _state: GameState,
    private readonly source: CommandSource,
  ) {}

  get state(): GameState {
    return this._state;
  }

  subscribe(listener: SessionListener): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  issue(command: Command): void {
    this.source.submit(command, this._state.tick);
  }

  /** Calcule un tick si possible. Renvoie faux si on attend des ordres (réseau). */
  advance(): boolean {
    const nextTick = this._state.tick + 1;
    if (!this.source.isTickReady(nextTick)) return false;
    const commands = this.source.takeCommandsForTick(nextTick);
    const result = step(this._state, this.rules, commands);

    for (const r of result.commandResults) {
      if (!r.ok) this.listeners.forEach((l) => l.onCommandRejected?.(r.error));
    }
    if (result.events.length > 0) this.listeners.forEach((l) => l.onEvents?.(result.events));
    return true;
  }

  replaceState(state: GameState): void {
    this._state = state;
    this.listeners.forEach((l) => l.onStateReplaced?.(state));
  }
}
