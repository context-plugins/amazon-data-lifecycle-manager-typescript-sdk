import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The unit of time in which to measure the Interval. For example, to deprecate a cross-Region AMI
 * copy after 3 months, specify Interval=3 and IntervalUnit=MONTHS.
 */
export const IntervalUnitCrossRegionCopyDeprecateRule = {
  Days: "DAYS",
  Weeks: "WEEKS",
  Months: "MONTHS",
  Years: "YEARS",
} as const;
export type IntervalUnitCrossRegionCopyDeprecateRule =
  | (typeof IntervalUnitCrossRegionCopyDeprecateRule)[keyof typeof IntervalUnitCrossRegionCopyDeprecateRule]
  | (string & {});

export const intervalUnitCrossRegionCopyDeprecateRuleSchema: EnumSchema<IntervalUnitCrossRegionCopyDeprecateRule> =
  s.enumOf<IntervalUnitCrossRegionCopyDeprecateRule>(IntervalUnitCrossRegionCopyDeprecateRule);
