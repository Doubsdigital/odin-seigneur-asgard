/** Données transitoires partagées entre les systèmes pendant un jour de simulation. */

import type { GameEvent } from "../events";
import type { ServiceKind } from "../rules";

export interface DayContext {
  /** Services reçus par chaque maison (id → services). */
  coverage: Map<number, Set<ServiceKind>>;
  events: GameEvent[];
}

export function createDayContext(events: GameEvent[]): DayContext {
  return { coverage: new Map(), events };
}
