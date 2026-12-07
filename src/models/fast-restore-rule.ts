import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  intervalUnitFastRestoreRuleSchema,
  type IntervalUnitFastRestoreRule,
} from "./interval-unit-fast-restore-rule.js";

export type FastRestoreRule = {
  /** The number of snapshots to be enabled with fast snapshot restore. */
  count?: number;
  /**
   * The amount of time to enable fast snapshot restore. The maximum is 100 years. This is
   * equivalent to 1200 months, 5200 weeks, or 36500 days.
   */
  interval?: number;
  /** The unit of time for enabling fast snapshot restore. */
  intervalUnit?: IntervalUnitFastRestoreRule;
  /** The Availability Zones in which to enable fast snapshot restore. */
  availabilityZones?: string[];
  /** The Availability Zone Ids in which to enable fast snapshot restore. */
  availabilityZoneIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fastRestoreRuleSchema: Schema<FastRestoreRule> = s.object<FastRestoreRule>(
  {
    count: s.optional(s.int()),
    interval: s.optional(s.int()),
    intervalUnit: s.optional(s.lazy(() => intervalUnitFastRestoreRuleSchema)),
    availabilityZones: s.optional(s.array(s.string())),
    availabilityZoneIds: s.optional(s.array(s.string())),
    _keysMap: {
      count: "Count",
      interval: "Interval",
      intervalUnit: "IntervalUnit",
      availabilityZones: "AvailabilityZones",
      availabilityZoneIds: "AvailabilityZoneIds",
    },
  },
  { additionalProperties: s.json() },
);
