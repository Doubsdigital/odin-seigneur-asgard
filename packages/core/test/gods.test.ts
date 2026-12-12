/** Dieux en colère, monstres envoyés par les dieux, duels entre dieux. */

import { describe, expect, it } from "vitest";
import { applyCommand } from "../src";
import type { GameEvent } from "../src";
import { createDayContext } from "../src/systems/context";
import { DUEL_TICKS } from "../src/systems/divine";
import { monthlyDivineEvents } from "../src/systems/religion";
import { flatGame, runDays, testRules } from "./fixtures";

describe("colère et combats des dieux", () => {
  it("un dieu en colère envoie son monstre sur la cité", () => {
    const base = testRules();
    const rules = {
      ...base,
      religion: { ...base.religion, eventPerMille: 1000, wrathMonsterPerMille: 1000 },
      gods: base.gods.map((g) => ({ ...g, monster: "troll" })),
      buildings: [
        ...base.buildings,
        {
          id: "temple_thor",
          category: "religion" as const,
          size: 1,
          cost: 1,
          employees: 0,
          needsRoad: false,
          placement: "land" as const,
          temple: { god: "thor", favorPerDay: 0 },
        },
      ],
    };
    const state = flatGame(rules);
    // Un dieu qu'on honorait (temple) puis qu'on délaisse.
    applyCommand(state, rules, { type: "build", building: "temple_thor", x: 3, y: 3 });
    state.gods.thor = 0;
    const events: GameEvent[] = [];
    monthlyDivineEvents(state, rules, createDayContext(events));
    expect(events.some((e) => e.type === "wrath")).toBe(true);
    expect(events.some((e) => e.type === "monsterAppeared" && e.god === "thor")).toBe(true);
    expect(state.monsters.length).toBe(1);
  });

  it("un dieu ami qui croise un dieu hostile l'affronte en duel", () => {
    const rules = testRules();
    const state = flatGame(rules);
    state.gods.thor = 100;
    const avatar = { hostile: false, px: 5, py: 5, until: 9999, progress: 0, destroyed: 0 };
    state.avatars.push({ ...avatar, id: 1, god: "thor", x: 5, y: 5 });
    state.avatars.push({ ...avatar, id: 2, god: "loki", hostile: true, x: 6, y: 5 });
    const events: GameEvent[] = [];
    runDays(state, rules, Math.ceil((DUEL_TICKS + 2) / rules.time.ticksPerDay), (e) =>
      events.push(e),
    );
    const duel = events.find((e) => e.type === "godDuel");
    expect(duel).toBeDefined();
    // Le vaincu quitte la cité.
    expect(state.avatars.length).toBe(1);
  });
});
