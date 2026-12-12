/**
 * @odin/data — règles et équilibrage du jeu, en JSON lisible et modifiable.
 *
 * Pour rééquilibrer : modifier les fichiers de `rules/`, puis lancer
 * `pnpm test` (validation) et `pnpm simulate` (partie automatique).
 */

import type {
  BuildingRule,
  EpisodeRule,
  GodRule,
  HousingLevelRule,
  MonsterRule,
  Rules,
  WorldRule,
} from "@odin/core";
import balance from "../rules/balance.json";
import buildings from "../rules/buildings.json";
import gods from "../rules/gods.json";
import housing from "../rules/housing.json";
import monsters from "../rules/monsters.json";
import scenario from "../rules/scenario.json";
import world from "../rules/world.json";
import campaign from "../rules/campaign.json";
import { assertValidRules } from "./validate";

export { validateRules, assertValidRules } from "./validate";
export { ReferenceBuilder, prepareReferenceMap, referencePlan } from "./referenceCity";
export type { PlannedBuild } from "./referenceCity";

type Sections =
  | "buildings"
  | "housingLevels"
  | "gods"
  | "monsters"
  | "objectives"
  | "defeatAfterPopulation"
  | "world"
  | "campaign";

export const defaultRules: Rules = assertValidRules({
  ...(balance as Omit<Rules, Sections>),
  ...(scenario as Pick<Rules, "objectives" | "defeatAfterPopulation">),
  buildings: buildings as BuildingRule[],
  housingLevels: housing as HousingLevelRule[],
  gods: gods as GodRule[],
  monsters: monsters as MonsterRule[],
  world: world as WorldRule,
  campaign: campaign as EpisodeRule[],
});
