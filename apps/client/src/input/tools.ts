/** Outil actif du joueur. */

export type Tool =
  | { kind: "inspect" }
  | { kind: "demolish" }
  | { kind: "roadblock" }
  | { kind: "squad" }
  | { kind: "build"; building: string };

export const INSPECT: Tool = { kind: "inspect" };

export function sameTool(a: Tool, b: Tool): boolean {
  if (a.kind !== b.kind) return false;
  return a.kind !== "build" || (b.kind === "build" && a.building === b.building);
}
