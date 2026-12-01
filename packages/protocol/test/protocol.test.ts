import { describe, expect, it } from "vitest";
import { orderCommands } from "../src";
import type { ScheduledCommand } from "../src";

const cmd = (tick: number, playerId: string, seq: number): ScheduledCommand => ({
  tick,
  playerId,
  seq,
  command: { type: "setTax", setting: 0 },
});

describe("orderCommands", () => {
  it("trie par tick, joueur puis numéro d'ordre", () => {
    const sorted = orderCommands([cmd(2, "b", 0), cmd(1, "b", 1), cmd(1, "a", 5), cmd(1, "b", 0)]);
    expect(sorted.map((c) => `${c.tick}${c.playerId}${c.seq}`)).toEqual([
      "1a5",
      "1b0",
      "1b1",
      "2b0",
    ]);
  });
});
