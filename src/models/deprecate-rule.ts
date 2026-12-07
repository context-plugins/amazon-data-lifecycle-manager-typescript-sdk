import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  intervalUnitDeprecateRuleSchema,
  type IntervalUnitDeprecateRule,
} from "./interval-unit-deprecate-rule.js";

export type DeprecateRule = {
  /**
   * If the schedule has a count-based retention rule, this parameter specifies the number of oldest
   * AMIs to deprecate. The count must be less than or equal to the schedule's retention count, and
   * it can't be greater than 1000.
   */
  count?: number;
  /**
   * If the schedule has an age-based retention rule, this parameter specifies the period after
   * which to deprecate AMIs created by the schedule. The period must be less than or equal to the
   * schedule's retention period, and it can't be greater than 10 years. This is equivalent to 120
   * months, 520 weeks, or 3650 days.
   */
  interval?: number;
  /** The unit of time in which to measure the Interval. */
  intervalUnit?: IntervalUnitDeprecateRule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deprecateRuleSchema: Schema<DeprecateRule> = s.object<DeprecateRule>(
  {
    count: s.optional(s.int()),
    interval: s.optional(s.int()),
    intervalUnit: s.optional(s.lazy(() => intervalUnitDeprecateRuleSchema)),
    _keysMap: {
      count: "Count",
      interval: "Interval",
      intervalUnit: "IntervalUnit",
    },
  },
  { additionalProperties: s.json() },
);
