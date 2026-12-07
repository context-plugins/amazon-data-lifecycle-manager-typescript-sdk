import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The unit of time in which to measure the Interval. For example, to retain a snapshots in the
 * archive tier for 6 months, specify Interval=6 and IntervalUnit=MONTHS.
 */
export const IntervalUnitRetentionArchiveTier = {
  Days: "DAYS",
  Weeks: "WEEKS",
  Months: "MONTHS",
  Years: "YEARS",
} as const;
export type IntervalUnitRetentionArchiveTier =
  | (typeof IntervalUnitRetentionArchiveTier)[keyof typeof IntervalUnitRetentionArchiveTier]
  | (string & {});

export const intervalUnitRetentionArchiveTierSchema: EnumSchema<IntervalUnitRetentionArchiveTier> =
  s.enumOf<IntervalUnitRetentionArchiveTier>(IntervalUnitRetentionArchiveTier);
