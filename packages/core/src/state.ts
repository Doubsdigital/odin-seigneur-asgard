/**
 * État complet d'une partie.
 *
 * Règle d'or : uniquement des données sérialisables en JSON (pas de Map, de
 * classe ni de fonction). L'état entier peut être sauvegardé, envoyé sur le
 * réseau ou haché pour détecter une désynchronisation.
 */

import type { Need, Objective, Resource, Rules, ServiceKind, Threats } from "./rules";

export const SCHEMA_VERSION = 14;

export const TERRAIN = {
  Grass: 0,
  Water: 1,
  Forest: 2,
  Rock: 3,
  /** Souche : arbre abattu par un bûcheron, repousse avec le temps. */
  Stump: 4,
  /** Pré fertile, le long de l'eau : constructible comme l'herbe. */
  Meadow: 5,
  /** Montagne : ni constructible ni franchissable. */
  Mountain: 6,
  /** Volcan (au cœur d'une chaîne de montagnes) : décor. */
  Volcano: 7,
} as const;
export type Terrain = (typeof TERRAIN)[keyof typeof TERRAIN];

/** Terrain où l'on peut bâtir et marcher (herbe, souche, pré). */
export function isOpenGround(t: Terrain | undefined): boolean {
  return t === TERRAIN.Grass || t === TERRAIN.Stump || t === TERRAIN.Meadow;
}

export interface Building {
  id: number;
  type: string;
  /** Coin nord (plus petits x et y) de l'emprise. */
  x: number;
  y: number;
  size: number;
  /** Orientation choisie à la pose, en quarts de tour (0–3). Affichage seulement. */
  rotation?: number;
  hasRoad: boolean;
  /** Ouvriers affectés ce jour. */
  workers: number;
  onStrike: boolean;
  /** Maisons uniquement. */
  level: number;
  residents: number;
  sick: number;
  /** Jours consécutifs où les besoins du niveau actuel ne sont pas couverts. */
  neglectDays: number;
  /** Besoins couverts lors du dernier calcul quotidien. */
  needsMet: Need[];
  /** Producteurs : un entrepôt est joignable par les chemins, les porteurs livrent. */
  delivering: boolean;
  /** Production en attente d'un porteur. */
  stored: number;
  /** Maisons : tick jusqu'auquel chaque service apporté par un marcheur reste actif. */
  access: Partial<Record<ServiceKind, number>>;
  /** Ateliers : tick jusqu'auquel le recruteur a trouvé de la main-d'œuvre. */
  laborUntil: number;
  /** Maisons : colons en route vers cette maison. */
  incoming: number;
  /** Tick à partir duquel un nouveau marcheur peut sortir. */
  nextWalkerTick: number;
  /**
   * Marcheurs errants : à chaque carrefour, tick où chaque sortie a été prise
   * (clé `case:direction`). Le marcheur suivant prend la moins récente, pour
   * couvrir tout le quartier régulièrement (comme Zeus).
   */
  crossings?: Record<string, number>;
  /** Entrepôts et marchés : marchandises réellement présentes dans le bâtiment. */
  goods: Partial<Record<Resource, number>>;
  /** Maisons : nourriture déposée par la marchande (laine, huile, hydromel : dans `goods`). */
  pantry: number;
  /** Fermes : sessions de travail faites depuis la dernière récolte. */
  growth: number;
  /** Ateliers : plus rien à exploiter à portée (arbres, gibier, roche, eau). */
  noSource: boolean;
  /** Maisons : attrait du quartier (jardins, eau, bruit des ateliers…). */
  appeal: number;
  /** Entrepôts : ressources refusées par le joueur (les porteurs vont ailleurs). */
  refused: Resource[];
  /** Entrepôt : ressources à vider vers les autres entrepôts (réglage « vider » de Zeus). */
  emptying?: Resource[];
  /** Entrepôt : ressources que ses charrettes vont chercher dans les autres entrepôts (« aller chercher »). */
  fetching?: Resource[];
  /** Risque d'incendie (0–100), remis à zéro par le veilleur du guet. */
  risk: number;
  /** Usure (0–100), remise à zéro par le veilleur du guet ; à 100, le bâtiment s'effondre. */
  damage?: number;
  /** Lieux de spectacle : élèves formés arrivés de l'école (réserve d'artistes). */
  performers?: number;
  /** Chemins : barrage routier (les marcheurs errants ne le franchissent pas). */
  roadblock?: true;
  /** Sanctuaires : matériaux déjà incorporés à l'édifice. */
  built: Partial<Record<Resource, number>>;
}

/** Héros arrivé dans la cité. */
export interface HeroState {
  id: string;
  x: number;
  y: number;
  /** Tick de retour d'expédition (0 : dans la cité). */
  awayUntil: number;
  /** Monstres abattus. */
  slain: number;
}

/** Quête demandée par un dieu. */
export interface Quest {
  god: string;
  hero: string;
  /** Tick limite pour envoyer le héros. */
  deadline: number;
  /** Héros parti : tick de son retour (0 : pas encore parti). */
  returns: number;
}

/** Dieu présent sur la carte : en promenade (ami) ou à l'assaut (Loki). */
export interface Avatar {
  id: number;
  god: string;
  hostile: boolean;
  x: number;
  y: number;
  /** Case précédente (promenade : ne pas faire demi-tour). */
  px: number;
  py: number;
  /** Tick de départ (promenade). */
  until: number;
  /** Ticks passés à frapper le bâtiment visé (Loki). */
  progress: number;
  destroyed: number;
  /** Duel en cours contre un autre dieu : adversaire et tick de fin. */
  duelWith?: number;
  duelUntil?: number;
}

/**
 * Personnage qui marche sur la carte. Ses déplacements portent les effets du
 * jeu : livraisons, services, recrutement, arrivée des colons.
 */
export type WalkerKind =
  | "carrier"
  | "service"
  | "recruiter"
  | "settler"
  | "emigrant"
  /** Marchand étranger : entre par la route d'entrée, passe au comptoir, repart. */
  | "trader"
  /** Bûcheron, chasseur, pêcheur, carrier, mineur, fermier : sort travailler. */
  | "gatherer"
  /** Acheteur du marché : va chercher la nourriture au grenier. */
  | "buyer"
  /** Élève d'une école : va jusqu'au lieu de spectacle, sans servir en chemin. */
  | "trainee"
  /** Charrette d'entrepôt : va chercher (« aller chercher ») ou évacue (« vider ») une ressource. */
  | "cart";

export interface Walker {
  id: number;
  kind: WalkerKind;
  /** Bâtiment d'origine (0 = aucun). */
  home: number;
  /** Case actuelle et case visée ; `progress` ticks déjà faits vers la case visée. */
  x: number;
  y: number;
  nx: number;
  ny: number;
  progress: number;
  /** Trajet restant [x, y, …] (porteurs, retours, colons). */
  path: number[];
  /** Pas de flânerie restants (marcheurs de service et recruteurs). */
  steps: number;
  /** Case précédente, pour ne pas faire demi-tour dans une rue. */
  px: number;
  py: number;
  returning: boolean;
  service?: ServiceKind;
  resource?: Resource;
  /** Charge portée ou taille du groupe de colons. */
  amount: number;
  /** Marchande : panier de plusieurs biens (nourriture, laine, huile, hydromel). */
  cargo?: Partial<Record<Resource, number>>;
  /** Colons : maison visée ; ouvriers : case (index) de l'arbre, du rocher, du gibier… */
  target: number;
  /** Ouvriers : ticks de travail restants sur place (> 0 = au travail). */
  work: number;
}

/** Gibier (cerfs) qui erre près des forêts ; les chasseurs le traquent. */
export interface Animal {
  id: number;
  x: number;
  y: number;
  nx: number;
  ny: number;
  progress: number;
  /** Id du chasseur qui le traque (0 = libre) : il s'immobilise. */
  hunted: number;
}

export interface Monster {
  id: number;
  type: string;
  x: number;
  y: number;
  hp: number;
  /** Ticks passés à frapper le bâtiment visé. */
  progress: number;
  destroyed: number;
}

export interface MonthReport {
  taxes: number;
  wages: number;
  trade: number;
  balance: number;
}

export type Outcome = "playing" | "won" | "lost";

/** Ordre de commerce d'une ressource : vendre au-delà de `keep`, ou acheter jusqu'à `keep`. */
export interface TradeOrder {
  mode: "sell" | "buy";
  keep: number;
}

export interface WorldState {
  /** Cités avec qui une route commerciale est ouverte. */
  routes: string[];
  /** Unités échangées cette année, par « cité:ressource ». */
  traded: Record<string, number>;
  orders: Partial<Record<Resource, TradeOrder>>;
  /** Relation avec chaque cité (0–100). */
  relations: Record<string, number>;
  /** Demande en cours d'une cité : marchandises à livrer avant `deadline`. */
  request: { city: string; resource: Resource; amount: number; deadline: number } | null;
  /** Livraison faite (récompense et événement au tick suivant). */
  pendingFulfilled?: boolean;
  /** Cités alliées (relation au-dessus du seuil d'alliance). */
  allies: string[];
  /** Écart des prix (en %, −40 à +40) par « cité:ressource » : les cours évoluent. */
  prices?: Record<string, number>;
  /** Appel à l'aide militaire d'une cité amie : pillards de force `strength` à repousser. */
  callForHelp?: { city: string; strength: number; deadline: number } | null;
  /** Cités conquises par nos expéditions : elles paient un tribut chaque mois. */
  vassals?: string[];
}

/** Troupe en campagne sur la carte : position et chemin restant [x, y, …]. */
export interface Squad {
  x: number;
  y: number;
  path: number[];
}

/** Armée partie outre-mer : aller, bataille sur place, retour. */
export interface Expedition {
  city: string;
  huscarls: number;
  drakkars: number;
  /** Tick d'arrivée devant la cité, puis tick de retour au port. */
  arrives: number;
  returns: number;
  /** Issue de la bataille (connue à l'arrivée). */
  /** Expédition de secours (appel à l'aide d'une cité amie) : pas de conquête. */
  help?: boolean;
  won?: boolean;
}

export interface CityState {
  treasury: number;
  taxSetting: number;
  wageSetting: number;
  /** Niveau de difficulté choisi à la création (id de rules.difficulty). */
  difficulty: string;
  /** Moral de 0 à 100. */
  mood: number;
  /** Moral vers lequel la cité tend (affiché comme tendance). */
  moodTarget: number;
  /**
   * Stock total de chaque ressource (calculé) = réserve de départ + contenu
   * réel des entrepôts. Ne pas modifier directement : voir systems/stock.ts.
   */
  stock: Record<Resource, number>;
  /** Réserve de départ (les chariots du fondateur), hors entrepôts. */
  reserve: Record<Resource, number>;
  population: number;
  /** Habitants des domaines de notables (ils ne travaillent pas). */
  elite: number;
  sick: number;
  workforce: number;
  jobs: number;
  employed: number;
  unemployed: number;
  strikingBuildings: number;
  famine: boolean;
  /** Des maisons manquent de bois de chauffage (hiver). */
  cold: boolean;
  lastMonth: MonthReport;
}

export interface GameState {
  schemaVersion: number;
  seed: number;
  rngState: number;
  tick: number;
  width: number;
  height: number;
  /** Terrain par tuile, index = y * width + x. */
  terrain: Terrain[];
  /**
   * Relief (comme dans Zeus) : hauteur (0–4) de chaque coin de case, grille de
   * (width + 1) × (height + 1). Absent = carte plate (anciennes sauvegardes).
   */
  elevation?: number[];
  /** Id du bâtiment occupant chaque tuile, 0 = libre. */
  occupancy: number[];
  buildings: Building[];
  nextBuildingId: number;
  city: CityState;
  /** Faveur de chaque dieu (0 à maxFavor). */
  gods: Record<string, number>;
  walkers: Walker[];
  nextWalkerId: number;
  monsters: Monster[];
  /** Dieux présents sur la carte. */
  avatars: Avatar[];
  nextAvatarId: number;
  /** Par dieu : tick à partir duquel son aide peut de nouveau être demandée. */
  helpReady: Record<string, number>;
  /** Par dieu : tick de sa prochaine promenade. */
  nextVisit: Record<string, number>;
  /** Aides divines demandées, appliquées au tick suivant. */
  pendingHelp: string[];
  heroes: HeroState[];
  quest: Quest | null;
  questsDone: number;
  /** Départ en quête demandé (événement émis au tick suivant). */
  pendingQuestStart: boolean;
  huscarls: number;
  /** Jours de formation accumulés vers le prochain huscarl. */
  trainingProgress: number;
  drakkars: number;
  drakkarProgress: number;
  /** Flotte de pillards annoncée : force et tick du débarquement. */
  invasion: { strength: number; arrives: number; tribute: number } | null;
  invasionsRepelled: number;
  /** Tribut payé (événement émis au tick suivant). */
  pendingTribute: boolean;
  world: WorldState;
  /** Scénario joué : épisode de campagne (ou partie libre) et ses objectifs. */
  scenario: {
    episode: string | null;
    objectives: Objective[];
    defeatAfterPopulation: number;
    threats: Threats;
  };
  /** Bord de carte par où arrivent colons et marchands (null : pas de route d'entrée). */
  entry: { x: number; y: number } | null;
  /** Bord de carte par où partent émigrants et marchands. */
  exit: { x: number; y: number } | null;
  nextMonsterId: number;
  animals: Animal[];
  nextAnimalId: number;
  /** Souches qui repoussent : [index de case, tick de repousse, …]. */
  regrowth: number[];
  monstersSlain: number;
  peakPopulation: number;
  /** Ids des objectifs du scénario déjà atteints. */
  objectivesDone: string[];
  outcome: Outcome;
  /** Incrémenté à chaque changement de bâtiments (utile au rendu). */
  revision: number;
  /**
   * Ruines laissées par un incendie ou un effondrement : elles restent et
   * gênent la construction jusqu'à ce qu'on les déblaie (outil Démolir, payant).
   */
  ruins?: Ruin[];
  /** Dernière bataille contre des pillards, gardée pour l'afficher (résultat déjà calculé). */
  battle?: Battle | null;
  /** Troupe de huscarls que le joueur dirige sur la carte (absente = au casernement). */
  squad?: Squad | null;
  /** Armée envoyée à l'étranger (une à la fois). */
  expedition?: Expedition | null;
}

export function tileIndex(state: Pick<GameState, "width">, x: number, y: number): number {
  return y * state.width + x;
}

export function inBounds(
  state: Pick<GameState, "width" | "height">,
  x: number,
  y: number,
): boolean {
  return x >= 0 && y >= 0 && x < state.width && y < state.height;
}

export function terrainAt(state: GameState, x: number, y: number): Terrain | undefined {
  if (!inBounds(state, x, y)) return undefined;
  return state.terrain[tileIndex(state, x, y)];
}

export function buildingAt(state: GameState, x: number, y: number): Building | undefined {
  if (!inBounds(state, x, y)) return undefined;
  const id = state.occupancy[tileIndex(state, x, y)];
  if (!id) return undefined;
  return state.buildings.find((b) => b.id === id);
}

/** Maison du peuple ou domaine de notable. */
export function isHouse(
  building: Pick<Building, "type">,
  rules: Pick<Rules, "houseBuildingId" | "eliteHouseBuildingId">,
): boolean {
  return building.type === rules.houseBuildingId || building.type === rules.eliteHouseBuildingId;
}

/** Domaine de notable. */
export function isEliteHouse(
  building: Pick<Building, "type">,
  rules: Pick<Rules, "eliteHouseBuildingId">,
): boolean {
  return rules.eliteHouseBuildingId !== undefined && building.type === rules.eliteHouseBuildingId;
}

/** Centre de l'emprise ×2 (reste entier pour les emprises paires). */
export function doubledCenter(b: Pick<Building, "x" | "y" | "size">): { cx2: number; cy2: number } {
  return { cx2: b.x * 2 + b.size - 1, cy2: b.y * 2 + b.size - 1 };
}

/** Une avenue est-elle pavée ? (vrai pour tout ce qui n'a pas à l'être) */
export function isPaved(b: Building, rules: Rules): boolean {
  const pave = rules.buildings.find((r) => r.id === b.type)?.pave;
  return !pave || (b.built.stone ?? 0) >= pave.stone;
}

/** Matériaux restant à incorporer à un sanctuaire (0 : achevé ; -1 : pas un sanctuaire). */
export function sanctuaryRemaining(b: Building, rules: Rules): number {
  const sanctuary = rules.buildings.find((r) => r.id === b.type)?.sanctuary;
  if (!sanctuary) return -1;
  let left = 0;
  for (const [r, n] of Object.entries(sanctuary.materials) as Array<[Resource, number]>) {
    left += Math.max(0, n - (b.built[r] ?? 0));
  }
  return left;
}

/** Le sanctuaire achevé d'un dieu, s'il existe. */
export function completedSanctuary(
  state: GameState,
  rules: Rules,
  god: string,
): Building | undefined {
  return state.buildings.find(
    (b) =>
      rules.buildings.find((r) => r.id === b.type)?.sanctuary?.god === god &&
      sanctuaryRemaining(b, rules) === 0,
  );
}

export function hasSanctuary(state: GameState, rules: Rules, god: string): boolean {
  return completedSanctuary(state, rules, god) !== undefined;
}

/** Décombres d'un bâtiment détruit ; `burnt` : incendie (poutres calcinées). */
export interface Ruin {
  x: number;
  y: number;
  size: number;
  burnt: boolean;
  /** Ancien format (ruines temporaires) : ignoré. */
  until?: number;
}

/** Un combattant de la bataille (pillard ou défenseur), avec ses propres points de vie. */
export interface Fighter {
  /** 0 = pillard, 1 = défenseur de la cité. */
  side: 0 | 1;
  /** Rang dans sa ligne (sert à le placer à l'écran). */
  slot: number;
  hp: number;
  attack: number;
  /** Tick du dernier coup reçu (éclair rouge à l'écran). */
  hitAt: number;
}

/**
 * Bataille au débarquement, combattue tick par tick : chaque combattant frappe
 * un ennemi vivant au hasard ; le camp qui n'a plus personne debout a perdu.
 */
export interface Battle {
  x: number;
  y: number;
  fighters: Fighter[];
  /** Force d'attaque des pillards, rançon et puissance de défense au départ. */
  strength: number;
  tribute: number;
  defense: number;
  start: number;
  rounds: number;
  /** Fin de la bataille (tick) ; absente tant qu'on se bat. */
  end?: number;
  /** La cité a repoussé les pillards (connu à la fin). */
  won?: boolean;
  /** Les huscarls étaient trop loin au débarquement : ils arrivent en renfort. */
  awaitingSquad?: boolean;
}

/** Ruines qui couvrent cette case. */
export function ruinAt(state: GameState, x: number, y: number): Ruin | undefined {
  return state.ruins?.find((r) => x >= r.x && x < r.x + r.size && y >= r.y && y < r.y + r.size);
}

/** Hauteur du coin (x, y) d'une case (0 hors relief). */
export function cornerHeight(state: GameState, x: number, y: number): number {
  return state.elevation?.[y * (state.width + 1) + x] ?? 0;
}

/** L'emprise (x, y, taille) est-elle de niveau ? (On ne bâtit pas sur une pente.) */
export function isLevel(state: GameState, x: number, y: number, size: number): boolean {
  if (!state.elevation) return true;
  const h = cornerHeight(state, x, y);
  for (let dy = 0; dy <= size; dy++)
    for (let dx = 0; dx <= size; dx++) if (cornerHeight(state, x + dx, y + dy) !== h) return false;
  return true;
}
