/** Calendrier dérivé du tick : rien de plus à stocker dans l'état. */

import type { Rules } from "./rules";

export interface GameDate {
  /** Année, à partir de 1. */
  year: number;
  /** Mois, de 0 à monthsPerYear - 1. */
  month: number;
  /** Jour du mois, de 0 à daysPerMonth - 1. */
  day: number;
  /** Nombre total de jours écoulés. */
  totalDays: number;
}

export function dateFromTick(tick: number, rules: Rules): GameDate {
  const { ticksPerDay, daysPerMonth, monthsPerYear } = rules.time;
  const totalDays = Math.floor(tick / ticksPerDay);
  const totalMonths = Math.floor(totalDays / daysPerMonth);
  return {
    year: Math.floor(totalMonths / monthsPerYear) + 1,
    month: totalMonths % monthsPerYear,
    day: totalDays % daysPerMonth,
    totalDays,
  };
}
