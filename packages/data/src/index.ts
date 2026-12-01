/**
 * @odin/data — règles et équilibrage du jeu, en JSON lisible et modifiable.
 *
 * Pour rééquilibrer : modifier les fichiers de `rules/`, puis lancer
 * `pnpm test` (validation) et `pnpm simulate` (partie automatique).
 */

import type { BuildingRule, HousingLevelRule, Rules } from "@odin/core";
import balance from "../rules/balance.json";
import buildings from "../rules/buildings.json";
import housing from "../rules/housing.json";
import { assertValidRules } from "./validate";

export { validateRules, assertValidRules } from "./validate";

export const defaultRules: Rules = assertValidRules({
  ...(balance as Omit<Rules, "buildings" | "housingLevels">),
  buildings: buildings as BuildingRule[],
  housingLevels: housing as HousingLevelRule[],
});
