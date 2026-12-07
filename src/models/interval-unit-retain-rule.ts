import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The unit of time for time-based retention. For example, to retain snapshots for 3 months, specify
 * Interval=3 and IntervalUnit=MONTHS. Once the snapshot has been retained for 3 months, it is
 * deleted, or it is moved to the archive tier if you have specified an ArchiveRule.
 */
export const IntervalUnitRetainRule = {
  Days: "DAYS",
  Weeks: "WEEKS",
  Months: "MONTHS",
  Years: "YEARS",
} as const;
export type IntervalUnitRetainRule =
  | (typeof IntervalUnitRetainRule)[keyof typeof IntervalUnitRetainRule]
  | (string & {});

export const intervalUnitRetainRuleSchema: EnumSchema<IntervalUnitRetainRule> =
  s.enumOf<IntervalUnitRetainRule>(IntervalUnitRetainRule);
