/** Pictogrammes de l'interface (emoji : aucun fichier à charger, lisibles sur mobile). */

import type { BuildingCategory, Resource } from "@odin/core";

export const RESOURCE_ICONS: Record<Resource, string> = {
  food: "🌾",
  wood: "🪵",
  stone: "🪨",
  iron: "⛓️",
  wool: "🧶",
  honey: "🍯",
  mead: "🍶",
  oil: "🪔",
  weapons: "⚔️",
};

export const CATEGORY_ICONS: Record<BuildingCategory, string> = {
  road: "🛤️",
  housing: "🏠",
  food: "🌾",
  industry: "🪓",
  storage: "📦",
  service: "⛲",
  culture: "🎭",
  religion: "ᛟ",
  decor: "🌳",
  civic: "🛡️",
};

export const BUILDING_ICONS: Record<string, string> = {
  road: "🛤️",
  house: "🏠",
  manor: "🏡",
  sheepfold: "🐑",
  apiary: "🐝",
  sealer: "🦭",
  mead_brewery: "🍯",
  smithy: "⚒️",
  sauna: "♨️",
  skald_hall: "📜",
  skald_school: "🪕",
  rune_school: "ᚱ",
  thing_stone: "⚖️",
  training_yard: "🤼",
  games_field: "🏹",
  barley_farm: "🌾",
  fishing_hut: "🐟",
  hunting_lodge: "🦌",
  woodcutter: "🪓",
  quarry: "🪨",
  iron_mine: "⛏️",
  granary: "🛖",
  storehouse: "📦",
  trading_post: "⛵",
  market: "🧺",
  well: "💧",
  healer_hut: "🌿",
  mead_hall: "🍺",
  temple_odin: "🐦‍⬛",
  temple_thor: "⚡",
  temple_freyja: "🌸",
  temple_tyr: "🗡️",
  sanctuary_tyr: "🏛️",
  goat_farm: "🐐",
  apple_orchard: "🍎",
  torg: "🏪",
  sanctuary_odin: "🏛️",
  sanctuary_thor: "🏛️",
  sanctuary_freyja: "🏛️",
  hall_sigurd: "🐉",
  hall_brynhild: "🪽",
  hall_beowulf: "🗡️",
  hall_ragnar: "⛵",
  garden: "🌳",
  runestone: "🗿",
  royal_hall: "👑",
  tax_office: "💰",
  watch_house: "🔥",
  guard_post: "🗼",
  warrior_hall: "⚔️",
  shipyard: "⛵",
};

export const GOD_ICONS: Record<string, string> = {
  odin: "🐦‍⬛",
  thor: "⚡",
  freyja: "🌸",
  tyr: "🗡️",
  loki: "🐍",
};

export const HERO_ICONS: Record<string, string> = {
  sigurd: "🐉",
  brynhild: "🪽",
  beowulf: "🗡️",
  ragnar: "⛵",
};

export const GOLD = "⛁";
