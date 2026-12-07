import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  intervalUnitCrossRegionCopyDeprecateRuleSchema,
  type IntervalUnitCrossRegionCopyDeprecateRule,
} from "./interval-unit-cross-region-copy-deprecate-rule.js";

export type CrossRegionCopyDeprecateRule = {
  /**
   * The period after which to deprecate the cross-Region AMI copies. The period must be less than
   * or equal to the cross-Region AMI copy retention period, and it can't be greater than 10 years.
   * This is equivalent to 120 months, 520 weeks, or 3650 days.
   */
  interval?: number;
  /**
   * The unit of time in which to measure the Interval. For example, to deprecate a cross-Region AMI
   * copy after 3 months, specify Interval=3 and IntervalUnit=MONTHS.
   */
  intervalUnit?: IntervalUnitCrossRegionCopyDeprecateRule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crossRegionCopyDeprecateRuleSchema: Schema<CrossRegionCopyDeprecateRule> =
  s.object<CrossRegionCopyDeprecateRule>(
    {
      interval: s.optional(s.int()),
      intervalUnit: s.optional(s.lazy(() => intervalUnitCrossRegionCopyDeprecateRuleSchema)),
      _keysMap: {
        interval: "Interval",
        intervalUnit: "IntervalUnit",
      },
    },
    { additionalProperties: s.json() },
  );
