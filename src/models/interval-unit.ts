import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The unit of time for time-based retention. For example, to retain a cross-Region copy for 3
 * months, specify Interval=3 and IntervalUnit=MONTHS.
 */
export const IntervalUnit = {
  Days: "DAYS",
  Weeks: "WEEKS",
  Months: "MONTHS",
  Years: "YEARS",
} as const;
export type IntervalUnit = (typeof IntervalUnit)[keyof typeof IntervalUnit] | (string & {});

export const intervalUnitSchema: EnumSchema<IntervalUnit> = s.enumOf<IntervalUnit>(IntervalUnit);
