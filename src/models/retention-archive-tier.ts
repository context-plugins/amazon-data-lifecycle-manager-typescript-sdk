import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  intervalUnitRetentionArchiveTierSchema,
  type IntervalUnitRetentionArchiveTier,
} from "./interval-unit-retention-archive-tier.js";

export type RetentionArchiveTier = {
  /**
   * The maximum number of snapshots to retain in the archive storage tier for each volume. The
   * count must ensure that each snapshot remains in the archive tier for at least 90 days. For
   * example, if the schedule creates snapshots every 30 days, you must specify a count of 3 or more
   * to ensure that each snapshot is archived for at least 90 days.
   */
  count?: number;
  /**
   * Specifies the period of time to retain snapshots in the archive tier. After this period
   * expires, the snapshot is permanently deleted.
   */
  interval?: number;
  /**
   * The unit of time in which to measure the Interval. For example, to retain a snapshots in the
   * archive tier for 6 months, specify Interval=6 and IntervalUnit=MONTHS.
   */
  intervalUnit?: IntervalUnitRetentionArchiveTier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retentionArchiveTierSchema: Schema<RetentionArchiveTier> = s.object<RetentionArchiveTier>(
  {
    count: s.optional(s.int()),
    interval: s.optional(s.int()),
    intervalUnit: s.optional(s.lazy(() => intervalUnitRetentionArchiveTierSchema)),
    _keysMap: {
      count: "Count",
      interval: "Interval",
      intervalUnit: "IntervalUnit",
    },
  },
  { additionalProperties: s.json() },
);
