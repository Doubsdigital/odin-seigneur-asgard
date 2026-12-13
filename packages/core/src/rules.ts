/**
 * Contrat des règles du jeu.
 *
 * Le cœur ne contient AUCUN chiffre d'équilibrage : tout vient d'un objet `Rules`
 * injecté (fourni par @odin/data). On peut ainsi rééquilibrer, créer des modes
 * ou des mods sans toucher au moteur.
 *
 * Toutes les valeurs sont des entiers (déterminisme).
 */

/** Ressources stockées par la cité. */
export type Resource =
  | "food"
  | "wood"
  | "stone"
  | "iron"
  /** Laine de la bergerie : vêtements chauds des maisons. */
  | "wool"
  /** Miel du rucher : brassé en hydromel. */
  | "honey"
  /** Hydromel de la brasserie : boisson des notables. */
  | "mead"
  /** Huile de phoque : lampes des maisons. */
  | "oil"
  /** Armes de la forge : armement des guerriers, commerce, armes d'apparat des notables. */
  | "weapons"
  /** Chevaux du haras : montures des grands notables. */
  | "horses";
export const RESOURCES: readonly Resource[] = [
  "food",
  "wood",
  "stone",
  "iron",
  "wool",
  "honey",
  "mead",
  "oil",
  "weapons",
  "horses",
];

/** Biens que la marchande dépose dans les maisons, en plus de la nourriture. */
export type HouseGood = "wool" | "oil" | "mead" | "weapons" | "horses";
export const HOUSE_GOODS: readonly HouseGood[] = ["wool", "oil", "mead", "weapons", "horses"];

/** Festin des grands domaines : nourriture venue d'au moins ce nombre de sources. */
export const FEAST_SOURCES = 3;

/** Quantités de ressources (coût en matériaux, stock de départ…). */
export type ResourceAmounts = Partial<Record<Resource, number>>;

/**
 * Besoins qu'une maison peut exiger pour évoluer. `heat` : bois de chauffage en
 * hiver ; `wool`, `oil`, `mead` : biens livrés par la marchande ; `bath` : sauna ;
 * `culture` : au moins deux des trois piliers de la culture (sagesse, sagas, jeux).
 */
export type Need =
  | "water"
  | "food"
  | "health"
  | "leisure"
  | "security"
  | "faith"
  | "heat"
  | "wool"
  | "oil"
  | "mead"
  | "bath"
  | "culture"
  /** Armes d'apparat et chevaux, livrés par la marchande (domaines de notables). */
  | "weapons"
  | "horses"
  /** Festin : nourriture d'au moins trois sources différentes (orge, poisson, gibier…). */
  | "feast";

/** Services diffusés par un bâtiment dans un rayon. */
export type ServiceKind =
  | "water"
  | "market"
  | "health"
  | "leisure"
  | "security"
  | "faith"
  /** Sauna : hygiène (moins d'épidémies), exigé par les notables. */
  | "bath"
  /** Culture, pilier « sagesse et lois » : maîtres des runes de la pierre du Thing. */
  | "wisdom"
  /** Culture, pilier « sagas et musique » : skaldes de la halle des sagas. */
  | "sagas"
  /** Culture, pilier « jeux » : lutteurs et joueurs du champ des jeux. */
  | "games"
  /** Percepteur : les maisons visitées paient l'impôt. */
  | "tax"
  /** Veilleur du guet : remet à zéro le risque d'incendie des bâtiments visités. */
  | "fire";

export type BuildingCategory =
  | "road"
  | "defense"
  | "housing"
  | "food"
  | "industry"
  | "storage"
  | "service"
  | "culture"
  | "religion"
  | "decor"
  | "civic";

/**
 * - "land" : terrain constructible ;
 * - "shore" : doit toucher l'eau (pêcherie, comptoir…) ;
 * - "nearForest" / "nearRock" : une forêt / un rocher à 2 cases au plus (bûcheron, carrière…) ;
 * - "fertile" : au moins la moitié de l'emprise sur des prés fertiles (cultures, vergers).
 */
/** `water` : sur l'eau (ponts). */
export type Placement = "land" | "shore" | "nearForest" | "nearRock" | "fertile" | "water";

/** Ce que les ouvriers d'un atelier vont exploiter. */
export type GatherSource = "forest" | "rock" | "water" | "game" | "field";

/**
 * Travail réel d'un atelier : `gatherers` ouvriers sortent (selon l'efficacité),
 * marchent jusqu'à la source (arbre, rocher, rive, gibier), travaillent
 * `workTicks`, puis rapportent `load` unités à l'atelier.
 * Ferme (`field`) : les fermiers travaillent les sillons ; après `sessions`
 * sessions de travail, la récolte (`load`) est prête.
 */
export interface GatherRule {
  source: GatherSource;
  gatherers: number;
  workTicks: number;
  load: number;
  /** Distance de marche maximale (cases). */
  range: number;
  sessions?: number;
}

export interface BuildingRule {
  /** Étal d'un bien, à bâtir contre un Torg (grande place du marché). */
  stall?: Resource;
  /** Passage comme une route (ponts, avenues, portes) : les habitants y marchent. */
  road?: true;
  /** Rempart : les monstres mettent `wall` fois plus longtemps à l'abattre. */
  wall?: number;
  /** Se pose en glissant le doigt, case par case (comme les routes). */
  drag?: true;
  /** Identifiant stable, utilisé dans les sauvegardes et les clés de traduction. */
  id: string;
  category: BuildingCategory;
  /** Emprise carrée en tuiles (1 = 1×1, 2 = 2×2…). */
  size: number;
  cost: number;
  /** Nombre d'ouvriers nécessaires pour fonctionner à 100 %. */
  employees: number;
  /** Doit toucher une route pour fonctionner / être habité. */
  needsRoad: boolean;
  placement: Placement;
  /** Matériaux consommés à la construction, en plus de l'or. */
  materials?: ResourceAmounts;
  /**
   * Production quotidienne, stockée dans l'atelier puis portée à pied jusqu'à un
   * entrepôt acceptant cette ressource, par les chemins.
   * `winterPercent` : rendement en hiver (0 = à l'arrêt, défaut 100).
   */
  production?: {
    resource: Resource;
    perDay: number;
    winterPercent?: number;
    /** Production par de vrais allers-retours d'ouvriers (sinon : production quotidienne). */
    gather?: GatherRule;
    /**
     * Atelier de transformation : chaque unité produite consomme `perUnit` de
     * `resource`, que l'acheteur de l'atelier va chercher à l'entrepôt.
     */
    input?: { resource: Resource; perUnit: number; capacity: number; buyLoad: number };
  };
  /**
   * Attrait (« desirability » de Zeus) : ajoute `value` aux maisons proches,
   * en diminuant avec la distance jusqu'à `range` cases. Négatif pour les
   * ateliers bruyants ou sales.
   */
  appeal?: { value: number; range: number };
  /** Un seul exemplaire par cité (halle du roi). */
  unique?: boolean;
  /**
   * Risque d'incendie gagné chaque jour (sur 100). À 100, le bâtiment brûle,
   * sauf si un veilleur du guet est passé devant entre-temps.
   */
  fireRisk?: number;
  /**
   * Usure gagnée chaque jour (sur 100). À 100, le bâtiment s'effondre, sauf si
   * le veilleur du guet est passé l'entretenir entre-temps.
   */
  collapseRisk?: number;
  /** Service diffusé sans marcheur, dans un rayon fixe (puits, sécurité de la garde). */
  service?: { kind: ServiceKind; radius: number };
  /**
   * Service porté par un marcheur (marchande, guérisseuse, skalde, prêtre) :
   * il parcourt `range` cases de chemin et dessert les maisons devant lesquelles il passe.
   */
  roamer?: {
    service: ServiceKind;
    range: number;
    requires?: string;
    /** Lieu de spectacle : l'artiste ne sort que si une école lui a envoyé un élève formé. */
    performers?: boolean;
  };
  /**
   * École (comme dans Zeus) : forme des élèves qui marchent jusqu'à l'un des lieux
   * de spectacle `venues`. Les élèves ne servent pas les maisons en chemin et
   * passent les barrages ; ce sont les artistes du lieu qui apportent la culture.
   */
  school?: { venues: string[] };
  /** Entrepôt : reçoit les ressources listées, livrées à pied ; `capacity` par ressource. */
  storage?: { resources: Resource[]; capacity?: number };
  /**
   * Marché approvisionné : l'acheteur va chercher `buyLoad` d'un bien au grenier
   * ou à l'entrepôt ; la marchande emporte jusqu'à `carry` de chaque bien dans sa
   * tournée. `goods` : les étals du marché (défaut : nourriture seule).
   */
  supply?: {
    capacity: number;
    buyLoad: number;
    carry: number;
    goods?: Resource[];
    /** Charge de l'acheteur pour les biens autres que la nourriture (défaut : `buyLoad`). */
    goodsLoad?: number;
    /** Comme l'agora de Zeus : seuls les biens dont un étal est bâti contre lui sont vendus. */
    stalls?: true;
  };
  /** Temple : faveur gagnée chaque jour par le dieu, à pleine efficacité. */
  temple?: { god: string; favorPerDay: number };
  /** Défense contre les monstres : dégâts infligés chaque jour dans le rayon. */
  defense?: { power: number; radius: number };
  /** Comptoir : unités vendues au maximum chaque mois. */
  /** Commerce : `land` = comptoir des caravanes (routes terrestres seulement). */
  trade?: { unitsPerMonth: number; land?: true };
  /**
   * Sanctuaire (Zeus) : grand temple bâti par étapes. Ses ouvriers incorporent
   * chaque jour jusqu'à `buildPerDay` unités des matériaux (`materials`) que son
   * acheteur apporte de l'entrepôt. Achevé, il nourrit la faveur du dieu, qui
   * vient vivre dans la cité et marche dans ses rues.
   */
  /**
   * Avenue pavée : posée en chantier, elle ne compte (passage dallé, cachet)
   * qu'une fois pavée par les artisans d'une guilde des tailleurs de pierre.
   */
  pave?: { stone: number };
  /**
   * Guilde des tailleurs de pierre : son acheteur rapporte la pierre de
   * l'entrepôt, et ses artisans pavent chaque jour les avenues de son rayon.
   */
  paving?: { stonePerDay: number; range: number; capacity: number; buyLoad: number };
  sanctuary?: {
    god: string;
    materials: ResourceAmounts;
    buildPerDay: number;
    buyLoad: number;
    favorPerDay: number;
  };
}

/** Effet d'un dieu qui marche dans la cité, sur les maisons et ateliers proches. */
export type GodAura =
  { kind: "gold"; perBuilding: number } | { kind: "fireSafety" } | { kind: "heal" };

/** Effet d'une bénédiction ou d'une colère divine. */
export type DivineEffect =
  | { kind: "gold"; amount: number }
  | { kind: "food"; amount: number }
  /** Tyr : des guerriers rejoignent la garnison (huscarls). */
  | { kind: "warriors"; amount: number }
  | { kind: "heal" }
  | { kind: "slayMonsters" }
  | { kind: "loseGold"; percent: number }
  | { kind: "blight"; percent: number }
  | { kind: "lightning" }
  /** Tyr : une part des huscarls périt. */
  | { kind: "loseHuscarls"; percent: number }
  /** Njord : tempête, un drakkar sombre et une part des vivres est perdue. */
  | { kind: "storm"; percent: number }
  /** Frigg : la maladie frappe des foyers. */
  | { kind: "sickness"; houses: number }
  /** Heimdall : des bâtiments prennent feu (le guet peut encore les sauver). */
  | { kind: "fire"; count: number }
  /** Chasse monstres et dieux hostiles de la cité. */
  | { kind: "banish" };

export interface GodRule {
  id: string;
  /** Faveur perdue chaque jour (les dieux oublient vite). */
  decayPerDay: number;
  /** Au-dessus : chance de bénédiction chaque mois. */
  blessingAbove: number;
  /** En dessous : chance de colère chaque mois (si la cité est assez grande). */
  wrathBelow: number;
  blessing: DivineEffect;
  wrath: DivineEffect;
  /** Dieu secondaire : il n'agit (bienfaits, colère) que si la cité lui a bâti un temple. */
  optional?: true;
  /** Colère : ce monstre est envoyé sur la cité (d'après Zeus). */
  monster?: string;
  /** Un dieu très favorable intervient contre les monstres dès leur arrivée. */
  slaysMonstersAbove?: number;
  /** Une fois son sanctuaire achevé : promenade dans la cité tous les `everyDays` jours. */
  visit?: { everyDays: number; days: number; radius: number; aura: GodAura; chasesLoki?: boolean };
  /** Aide demandée par le joueur (sanctuaire achevé), puis attente de `cooldownDays`. */
  help?: { effect: DivineEffect; cooldownDays: number };
}

/** Condition d'arrivée d'un héros (Zeus : chaque héros a ses exigences). */
export type HeroRequirement =
  | { kind: "population"; min: number }
  | { kind: "stock"; resource: Resource; min: number }
  | { kind: "building"; building: string }
  | { kind: "elite"; min: number }
  | { kind: "favor"; god: string; min: number };

/** Héros : arrive dans sa halle quand toutes ses conditions sont remplies. */
export interface HeroRule {
  id: string;
  hallId: string;
  requirements: HeroRequirement[];
  /** Ticks entre deux pas quand il court vers un monstre. */
  moveEveryTicks: number;
}

/** Quêtes des dieux : envoyer tel héros accomplir un exploit. */
/** Ce qu'une cité étrangère achète ou vend : prix unitaire et quantité par an. */
export interface TradeOffer {
  price: number;
  perYear: number;
}

export type CityAttitude = "friendly" | "neutral" | "rival";

/** Cité du monde (Hedeby, Birka, Dyflin…), placée sur la carte du monde (0–100). */
export interface WorldCityRule {
  id: string;
  x: number;
  y: number;
  attitude: CityAttitude;
  /** Prix d'ouverture de la route commerciale (0 = pas de commerce possible). */
  routeCost: number;
  /** Ce que cette cité NOUS achète. */
  buys: Partial<Record<Resource, TradeOffer>>;
  /** Ce que cette cité NOUS vend. */
  sells: Partial<Record<Resource, TradeOffer>>;
  /** Joignable par la route : un comptoir des caravanes suffit (sinon, par la mer seulement). */
  land?: true;
  /** Puissance de sa garnison face à une expédition (défaut : selon l'attitude). */
  garrison?: number;
  /** Dieu que vénère cette cité : fâchée contre nous, elle peut nous l'envoyer. */
  god?: string;
}

/** Diplomatie (d'après Zeus) : relations, demandes des cités, cadeaux, alliés. */
export interface DiplomacyRule {
  /** Relation de départ selon l'attitude de la cité (0–100). */
  startRelation: Record<CityAttitude, number>;
  /** Chaque mois, la relation revient d'un point vers sa valeur de départ. */
  driftPerMonth: number;
  /** Chance mensuelle (pour mille) qu'une cité demande des marchandises. */
  requestPerMille: number;
  requestDays: number;
  requestMin: number;
  requestMax: number;
  /** Or reçu en récompense, en % du prix de vente des marchandises livrées. */
  rewardPercent: number;
  requestGain: number;
  requestLoss: number;
  /** Cadeau en or : 1 point de relation par tranche, plafonné par cadeau. */
  giftGold: number;
  giftGoldPerPoint: number;
  /** En dessous, impossible d'ouvrir une route avec cette cité. */
  minRouteRelation: number;
  /** Au-dessus : cité alliée, elle envoie des guerriers contre les pillards. */
  allyRelation: number;
  allyDefense: number;
  /** Au-dessus, la cité rivale ne lance plus d'invasion. */
  peaceRelation: number;
  /** Tribut payé : la rivale est un peu apaisée ; invasion repoussée : elle enrage. */
  tributeGain: number;
  repelledLoss: number;
  /** Cités fâchées qui envoient leur dieu (ou son monstre) : chance mensuelle, seuil de relation. */
  godSend?: { perMille: number; belowRelation: number; minPopulation: number };
  /** Appels à l'aide militaire : chance mensuelle (pour mille), force des pillards, délai, récompense. */
  help?: {
    perMille: number;
    minStrength: number;
    maxStrength: number;
    days: number;
    gain: number;
    goldPerStrength: number;
  };
}

export interface WorldRule {
  /** Position de notre cité sur la carte du monde. */
  home: { x: number; y: number };
  /** Routes ouvertes dès le début de la partie (le marché voisin). */
  startRoutes?: string[];
  cities: WorldCityRule[];
  diplomacy?: DiplomacyRule;
}

/** Armée : huscarls formés à la halle des guerriers, drakkars bâtis au chantier naval. */
export interface ArmyRule {
  /** Armes consommées pour former un huscarl. */
  weaponsPerHuscarl: number;
  /** Jours pour former un huscarl dans une halle des guerriers. */
  trainDays: number;
  /** Bâtiment qui forme les huscarls. */
  hall: string;
  huscarlsPerHall: number;
  huscarlPower: number;
  /** Solde mensuelle d'un huscarl. */
  upkeepPerMonth: number;
  shipyard: string;
  drakkarDays: number;
  drakkarWood: number;
  drakkarPower: number;
  drakkarsPerYard: number;
  /** Expéditions outre-mer (d'après les conquêtes de Zeus). */
  expedition?: ExpeditionRule;
}

export interface ExpeditionRule {
  /** Jours de mer par unité de distance sur la carte du monde (au moins `minDays`). */
  daysPerDistance: number;
  minDays: number;
  /** Chaque drakkar embarque au plus ce nombre de huscarls. */
  huscarlsPerDrakkar: number;
  /** Garnison par défaut selon l'attitude de la cité visée. */
  garrison: Record<CityAttitude, number>;
  /** Tribut mensuel d'une cité vassale (avant la difficulté). */
  tributePerMonth: number;
  /** Relation perdue avec la cité attaquée en cas d'échec. */
  relationLoss: number;
}

/** Invasions de pillards venus par la mer (d'après les armées rivales de Zeus). */
export interface InvasionRule {
  firstYear: number;
  minPopulation: number;
  /** Chance mensuelle (pour mille) qu'une flotte soit annoncée. */
  perMille: number;
  /** Préavis entre l'annonce et le débarquement. */
  warningDays: number;
  /** Force de base, multipliée par √(années + 1) puis par la difficulté. */
  baseStrength: number;
  /** Or du tribut par point de force (avant la difficulté). */
  tributePerStrength: number;
  /** Défaite : part du trésor pillée et bâtiments rasés. */
  plunderPercent: number;
  buildingsBurned: number;
}

export interface QuestRule {
  firstYear: number;
  /** Chance mensuelle (pour mille) qu'un dieu demande une quête. */
  perMille: number;
  /** Délai pour envoyer le héros. */
  deadlineDays: number;
  /** Durée de l'expédition. */
  travelDays: number;
  rewardGold: number;
  rewardFavor: number;
  /** Faveur perdue si le délai passe. */
  failFavor: number;
}

/** Loki, dieu hostile : il surgit, marche sur la cité et la ravage. */
export interface LokiRule {
  firstYear: number;
  minPopulation: number;
  /** Chance mensuelle (pour mille). */
  attackPerMille: number;
  moveEveryTicks: number;
  ticksToDestroy: number;
  maxDestroyed: number;
}

export interface MonsterRule {
  id: string;
  hp: number;
  /** Ticks entre deux déplacements d'une case. */
  moveEveryTicks: number;
  /** Ticks passés au contact d'un bâtiment pour le détruire. */
  ticksToDestroy: number;
  /** Après autant de destructions, le monstre repart, repu. */
  maxDestroyed: number;
  /** N'apparaît qu'en hiver. */
  winterOnly: boolean;
}

export type Objective =
  | { id: string; kind: "population"; target: number }
  | { id: string; kind: "treasury"; target: number }
  | { id: string; kind: "housingLevel"; level: number; count: number }
  | { id: string; kind: "favor"; god: string; target: number }
  | { id: string; kind: "monstersSlain"; target: number }
  | { id: string; kind: "building"; building: string; count: number }
  | { id: string; kind: "routes"; target: number }
  | { id: string; kind: "allies"; target: number }
  | { id: string; kind: "invasionsRepelled"; target: number }
  | { id: string; kind: "questsDone"; target: number }
  | { id: string; kind: "vassals"; target: number };

/** Années d'apparition des menaces (99 = jamais dans cet épisode). */
export interface Threats {
  monsters?: number;
  loki?: number;
  invasions?: number;
}

/** Épisode de la campagne : objectifs et conditions de départ propres. */
export interface EpisodeRule {
  id: string;
  objectives: Objective[];
  defeatAfterPopulation?: number;
  startingTreasury?: number;
  /** Routes ouvertes au départ (remplace celles des règles). */
  startRoutes?: string[];
  threats?: Threats;
}

export interface HousingLevelRule {
  id: string;
  capacity: number;
  /** Impôt mensuel par habitant au taux « normal ». */
  taxPerResident: number;
  /** Besoins à satisfaire pour ATTEINDRE ce niveau (et y rester). */
  needs: Need[];
  /** Moral minimum de la cité pour atteindre ce niveau. */
  minMood: number;
  /** Attrait minimum du quartier pour atteindre ce niveau (et y rester). */
  minAppeal?: number;
  /** Risque d'épidémie de base, en pour-dix-mille par jour. */
  diseaseBase: number;
  /**
   * Niveau de notables (domaines) : seuls les domaines y vivent. Leurs
   * habitants ne travaillent pas mais paient un gros impôt.
   */
  elite?: boolean;
}

export interface TaxSettingRule {
  id: string;
  /** Multiplicateur en pourcentage appliqué à l'impôt de base. */
  percent: number;
  /** Effet sur le moral cible. */
  mood: number;
}

export interface WageSettingRule {
  id: string;
  /** Salaire versé, en % du salaire de base. */
  percent: number;
  /** Salaires trop bas : plus aucun colon ne vient (Zeus). */
  blocksImmigration?: boolean;
}

/**
 * Niveau de difficulté, d'après Zeus (débutant → olympien). Les pourcentages
 * s'appliquent aux valeurs de base, calibrées pour le niveau « mortel ».
 */
export interface DifficultyRule {
  id: string;
  /** Coût en pièces des constructions. */
  costPercent: number;
  /** Vitesse de montée du risque d'incendie. */
  firePercent: number;
  /** Risque d'épidémie. */
  diseasePercent: number;
  /** Grèves, émeutes et départs des mécontents (le « crime » de Zeus). */
  unrestPercent: number;
  /** Impôt des notables. */
  eliteTaxPercent: number;
  /** Niveaux de maisons communes qui ne paient que la moitié de l'impôt. */
  halfTaxLevels: number[];
  /** Ajustement du moral par taux d'impôt (même ordre que taxSettings). */
  taxMoodDelta: number[];
  /** Part des habitants qui travaillent, par niveau de salaire (ordre de wageSettings). */
  workforcePercent: number[];
  /** Force des pillards (Zeus : troupes rivales 3 / 4 / 4,5 / 5 / 6). Défaut 100. */
  invasionPercent?: number;
  /** Prix du tribut pour acheter leur départ (Zeus : 1 / 3 / 4 / 5 / 7). Défaut 100. */
  tributePercent?: number;
  /** Prix obtenus en vendant aux cités du monde. Défaut 100. */
  tradePercent?: number;
}

export interface Rules {
  version: number;
  time: { ticksPerDay: number; daysPerMonth: number; monthsPerYear: number };
  /** `entryRoad: false` : pas de route d'entrée (cartes de test). */
  map: { width: number; height: number; entryRoad?: boolean };
  startingTreasury: number;
  startingStock: ResourceAmounts;
  startingMood: number;
  houseBuildingId: string;
  /** Domaine de notable (optionnel) : maisons des niveaux `elite`. */
  eliteHouseBuildingId?: string;
  roadBuildingId: string;
  economy: {
    wagePerWorkerPerMonth: number;
    /** Ordre d'affectation des ouvriers quand il en manque (puis ordre de construction). */
    labourPriority: BuildingCategory[];
    defaultTaxSetting: number;
    /** Niveaux de salaire (Zeus : aucun → très élevé). */
    wageSettings: WageSettingRule[];
    defaultWageSetting: number;
    taxSettings: TaxSettingRule[];
    bankruptcyThreshold: number;
    /** Si vrai, seules les maisons visitées par un percepteur ce mois-ci paient. */
    taxNeedsCollector?: boolean;
  };
  food: {
    residentsPerFoodUnit: number;
    /** Jours de réserve qu'une maison accepte de la marchande (défaut 20). */
    pantryDays?: number;
  };
  /**
   * Biens des maisons (laine, huile, hydromel) : tous les `everyDays` jours, une
   * maison consomme 1 unité par tranche de `residentsPerUnit` habitants.
   * Elle en garde au plus `stockRounds` consommations d'avance.
   */
  goods?: {
    everyDays: number;
    stockRounds: number;
    residentsPerUnit: Partial<Record<HouseGood, number>>;
  };
  /** Attrait apporté par le paysage : eau et forêt proches (optionnel). */
  appeal?: { waterBonus: number; forestBonus: number; range: number };
  /** Nature : repousse des arbres et gibier (optionnel). */
  nature?: {
    regrowDays: number;
    maxAnimals: number;
    /** Ticks pour qu'un cerf parcoure une case. */
    animalTicksPerTile: number;
  };
  population: {
    immigrationPerDay: number;
    immigrationMinMood: number;
    emigrationBelowMood: number;
    emigrationPercentPerDay: number;
    /** Zeus : plus de colons si le chômage dépasse ce % de la main-d'œuvre… */
    unemploymentBlockPercent?: number;
    /** … et ce nombre de chômeurs. */
    unemploymentBlockMin?: number;
  };
  mood: {
    base: number;
    maxChangePerDay: number;
    unemploymentTolerancePercent: number;
    /** En dessous de cette population active, le chômage ne pèse pas sur le moral (hameau). */
    unemploymentMinWorkforce: number;
    unemploymentMaxPenalty: number;
    fullEmploymentBonus: number;
    faminePenalty: number;
    wellFedBonus: number;
    sicknessPenaltyPerPercent: number;
    sicknessMaxPenalty: number;
    leisureMaxBonus: number;
    unpaidWagesPenalty: number;
    housingLevelBonus: number;
  };
  health: {
    noWaterRisk: number;
    noHealerRisk: number;
    famineRisk: number;
    overcrowdedRisk: number;
    /** Part des habitants qui tombent malades lors d'une épidémie, en %. */
    outbreakPercent: number;
    /** Part des malades qui meurent chaque jour sans guérisseur, en %. */
    deathPercentUntreated: number;
    /** Part des malades guéris chaque jour avec guérisseur, en %. */
    recoveryPercentTreated: number;
    /** Part des malades guéris chaque jour sans guérisseur, en %. */
    recoveryPercentUntreated: number;
  };
  unrest: {
    strikeBelowMood: number;
    strikeEndAboveMood: number;
    strikeStartPerMille: number;
    strikeEndPerMille: number;
    riotBelowMood: number;
    riotPerMille: number;
  };
  housing: {
    /** Jours de manque avant qu'une maison ne régresse. */
    devolveAfterDays: number;
  };
  walkers: {
    /** Ticks pour parcourir une case. */
    ticksPerTile: number;
    /** Distance (en cases) à laquelle un marcheur dessert ou recrute. */
    reach: number;
    /** Durée de l'effet du passage d'un marcheur de service sur une maison. */
    serviceAccessTicks: number;
    /** Durée pendant laquelle un atelier garde l'accès à la main-d'œuvre. */
    laborAccessTicks: number;
    /** Pause entre deux sorties d'un marcheur. */
    restTicks: number;
    recruiterRange: number;
    /** Charge d'un porteur. */
    carrierLoad: number;
    /** Porteurs en route en même temps pour un même atelier. */
    maxCarriers: number;
    /** Un atelier garde au plus ce stock en attente ; au-delà, la production est perdue. */
    maxStored: number;
    /** Longueur maximale d'un trajet de porteur (en cases). */
    maxCarrierPath: number;
    /** Colons par groupe. */
    settlerGroup: number;
  };
  seasons: {
    /** Mois d'hiver (0 = premier mois). */
    winterMonths: number[];
    /** Habitants chauffés par unité de bois et par jour. */
    firewoodResidentsPerUnit: number;
    /** Malus de moral maximum quand toute la cité a froid. */
    coldMoodPenalty: number;
    coldDiseaseRisk: number;
  };
  world: WorldRule;
  religion: {
    startingFavor: number;
    maxFavor: number;
    /** Coût d'une fête et faveur gagnée. */
    festivalCost: number;
    festivalFavor: number;
    /** Les grandes cités lassent les dieux : +1 d'érosion par tranche de N habitants. */
    residentsPerExtraDecay: number;
    /** Chance mensuelle (pour mille) de bénédiction ou de colère. */
    eventPerMille: number;
    /** Les dieux ignorent les hameaux plus petits. */
    minPopulationForWrath: number;
    /** Bonus de moral max quand la faveur moyenne est au maximum. */
    favorMoodBonus: number;
    /** Colère : chance (pour mille) que le dieu envoie aussi son monstre. */
    wrathMonsterPerMille?: number;
    /** Caprices : chance mensuelle (pour mille) qu'un dieu se fâche sans raison, et qu'il envoie alors son monstre. */
    capricePerMille?: number;
    capriceMonsterPerMille?: number;
    /** Population à partir de laquelle un dieu furieux vient ravager la cité en personne. */
    godAttackMinPopulation?: number;
  };
  monsterSettings: {
    /** Pas de monstre avant cette année. */
    firstYear: number;
    minPopulation: number;
    /** Chance mensuelle (pour mille) d'attaque. */
    attackPerMille: number;
    /** Dégâts des soldats et des tours sur les monstres, en % (les héros, eux, frappent fort). */
    armorPercent?: number;
  };
  difficulty: { default: string; levels: DifficultyRule[] };
  /** Objectifs du scénario : tous atteints = victoire. */
  objectives: Objective[];
  /** Une cité qui a atteint cette population puis tombe à 0 est perdue. */
  defeatAfterPopulation: number;
  buildings: BuildingRule[];
  housingLevels: HousingLevelRule[];
  gods: GodRule[];
  monsters: MonsterRule[];
  loki?: LokiRule;
  heroes?: HeroRule[];
  quests?: QuestRule;
  army?: ArmyRule;
  invasions?: InvasionRule;
  /** Épisodes de la campagne, dans l'ordre. */
  campaign?: EpisodeRule[];
}

export function getBuildingRule(rules: Rules, id: string): BuildingRule {
  const rule = rules.buildings.find((b) => b.id === id);
  if (!rule) throw new Error(`Bâtiment inconnu : ${id}`);
  return rule;
}

export function findBuildingRule(rules: Rules, id: string): BuildingRule | undefined {
  return rules.buildings.find((b) => b.id === id);
}

export function findGodRule(rules: Rules, id: string): GodRule | undefined {
  return rules.gods.find((g) => g.id === id);
}

export function isWinterMonth(rules: Rules, month: number): boolean {
  return rules.seasons.winterMonths.includes(month);
}

/** Premier niveau des domaines de notables (-1 s'il n'y en a pas). */
export function firstEliteLevel(rules: Rules): number {
  return rules.housingLevels.findIndex((l) => l.elite);
}

export function getHousingLevel(rules: Rules, level: number): HousingLevelRule {
  const rule = rules.housingLevels[level];
  if (!rule) throw new Error(`Niveau de maison inconnu : ${level}`);
  return rule;
}

export function getTaxSetting(rules: Rules, index: number): TaxSettingRule {
  const rule = rules.economy.taxSettings[index];
  if (!rule) throw new Error(`Taux d'impôt inconnu : ${index}`);
  return rule;
}

export function getWageSetting(rules: Rules, index: number): WageSettingRule {
  const rule = rules.economy.wageSettings[index];
  if (!rule) throw new Error(`Niveau de salaire inconnu : ${index}`);
  return rule;
}

export function findDifficulty(rules: Rules, id: string): DifficultyRule | undefined {
  return rules.difficulty.levels.find((d) => d.id === id);
}

export function getDifficulty(rules: Rules, id: string): DifficultyRule {
  const rule = findDifficulty(rules, id);
  if (!rule) throw new Error(`Difficulté inconnue : ${id}`);
  return rule;
}

/** Coût en pièces d'un bâtiment selon la difficulté. */
/** Prix réellement payé par une cité du monde quand nous lui vendons (difficulté comprise). */
export function salePrice(rules: Rules, difficulty: string, basePrice: number): number {
  const percent = getDifficulty(rules, difficulty).tradePercent ?? 100;
  return Math.max(1, Math.round((basePrice * percent) / 100));
}

export function buildingCost(rules: Rules, rule: BuildingRule, difficulty: string): number {
  return Math.round((rule.cost * getDifficulty(rules, difficulty).costPercent) / 100);
}

/** Applique un pourcentage à un taux en gardant au moins 1 si le taux de base est positif. */
export function scaled(value: number, percent: number): number {
  if (value <= 0) return 0;
  return Math.max(1, Math.round((value * percent) / 100));
}

/** Les trois piliers de la culture ; une maison a « la culture » avec au moins `CULTURE_PILLARS_NEEDED`. */
export const CULTURE_SERVICES: readonly ServiceKind[] = ["wisdom", "sagas", "games"];
export const CULTURE_PILLARS_NEEDED = 2;
/** Élèves formés qu'un lieu de spectacle peut garder en réserve. */
export const MAX_PERFORMERS = 3;

/** Les habitants marchent-ils sur ce type de bâtiment (routes, ponts, avenues, portes) ? */
export function isRoadType(rules: Rules, type: string): boolean {
  return (
    type === rules.roadBuildingId || rules.buildings.some((b) => b.id === type && b.road === true)
  );
}
