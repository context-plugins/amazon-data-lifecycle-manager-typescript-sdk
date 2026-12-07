import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The unit of time for the automatic unsharing interval. */
export const UnshareIntervalUnit = {
  Days: "DAYS",
  Weeks: "WEEKS",
  Months: "MONTHS",
  Years: "YEARS",
} as const;
export type UnshareIntervalUnit =
  | (typeof UnshareIntervalUnit)[keyof typeof UnshareIntervalUnit]
  | (string & {});

export const unshareIntervalUnitSchema: EnumSchema<UnshareIntervalUnit> =
  s.enumOf<UnshareIntervalUnit>(UnshareIntervalUnit);
