import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { intervalUnitRetainRuleSchema, type IntervalUnitRetainRule } from "./interval-unit-retain-rule.js";

export type RetainRule = {
  /**
   * The number of snapshots to retain for each volume, up to a maximum of 1000. For example if you
   * want to retain a maximum of three snapshots, specify 3. When the fourth snapshot is created,
   * the oldest retained snapshot is deleted, or it is moved to the archive tier if you have
   * specified an ArchiveRule.
   */
  count?: number;
  /**
   * The amount of time to retain each snapshot. The maximum is 100 years. This is equivalent to
   * 1200 months, 5200 weeks, or 36500 days.
   */
  interval?: number;
  /**
   * The unit of time for time-based retention. For example, to retain snapshots for 3 months,
   * specify Interval=3 and IntervalUnit=MONTHS. Once the snapshot has been retained for 3 months,
   * it is deleted, or it is moved to the archive tier if you have specified an ArchiveRule.
   */
  intervalUnit?: IntervalUnitRetainRule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retainRuleSchema: Schema<RetainRule> = s.object<RetainRule>(
  {
    count: s.optional(s.int()),
    interval: s.optional(s.int()),
    intervalUnit: s.optional(s.lazy(() => intervalUnitRetainRuleSchema)),
    _keysMap: {
      count: "Count",
      interval: "Interval",
      intervalUnit: "IntervalUnit",
    },
  },
  { additionalProperties: s.json() },
);
