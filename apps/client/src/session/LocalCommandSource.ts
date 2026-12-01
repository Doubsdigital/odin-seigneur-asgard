import type { Command } from "@odin/core";
import { orderCommands } from "@odin/protocol";
import type { ScheduledCommand } from "@odin/protocol";
import type { CommandSource } from "./CommandSource";

/** Source solo : utilise déjà le format réseau (ScheduledCommand) pour rester compatible. */
export class LocalCommandSource implements CommandSource {
  private pending: ScheduledCommand[] = [];
  private seq = 0;

  constructor(private readonly playerId = "local") {}

  submit(command: Command, currentTick: number): void {
    this.pending.push({ tick: currentTick + 1, playerId: this.playerId, seq: this.seq++, command });
  }

  isTickReady(): boolean {
    return true;
  }

  takeCommandsForTick(tick: number): Command[] {
    const due = this.pending.filter((c) => c.tick <= tick);
    this.pending = this.pending.filter((c) => c.tick > tick);
    return orderCommands(due).map((c) => c.command);
  }
}
