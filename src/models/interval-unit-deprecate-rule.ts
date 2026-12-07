import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The unit of time in which to measure the Interval. */
export const IntervalUnitDeprecateRule = {
  Days: "DAYS",
  Weeks: "WEEKS",
  Months: "MONTHS",
  Years: "YEARS",
} as const;
export type IntervalUnitDeprecateRule =
  | (typeof IntervalUnitDeprecateRule)[keyof typeof IntervalUnitDeprecateRule]
  | (string & {});

export const intervalUnitDeprecateRuleSchema: EnumSchema<IntervalUnitDeprecateRule> =
  s.enumOf<IntervalUnitDeprecateRule>(IntervalUnitDeprecateRule);
