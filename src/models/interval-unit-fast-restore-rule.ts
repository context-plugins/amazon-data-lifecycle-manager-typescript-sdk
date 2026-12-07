import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The unit of time for enabling fast snapshot restore. */
export const IntervalUnitFastRestoreRule = {
  Days: "DAYS",
  Weeks: "WEEKS",
  Months: "MONTHS",
  Years: "YEARS",
} as const;
export type IntervalUnitFastRestoreRule =
  | (typeof IntervalUnitFastRestoreRule)[keyof typeof IntervalUnitFastRestoreRule]
  | (string & {});

export const intervalUnitFastRestoreRuleSchema: EnumSchema<IntervalUnitFastRestoreRule> =
  s.enumOf<IntervalUnitFastRestoreRule>(IntervalUnitFastRestoreRule);
