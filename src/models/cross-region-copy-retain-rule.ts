import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { intervalUnitSchema, type IntervalUnit } from "./interval-unit.js";

export type CrossRegionCopyRetainRule = {
  /**
   * The amount of time to retain a cross-Region snapshot or AMI copy. The maximum is 100 years.
   * This is equivalent to 1200 months, 5200 weeks, or 36500 days.
   */
  interval?: number;
  /**
   * The unit of time for time-based retention. For example, to retain a cross-Region copy for 3
   * months, specify Interval=3 and IntervalUnit=MONTHS.
   */
  intervalUnit?: IntervalUnit;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crossRegionCopyRetainRuleSchema: Schema<CrossRegionCopyRetainRule> =
  s.object<CrossRegionCopyRetainRule>(
    {
      interval: s.optional(s.int()),
      intervalUnit: s.optional(s.lazy(() => intervalUnitSchema)),
      _keysMap: {
        interval: "Interval",
        intervalUnit: "IntervalUnit",
      },
    },
    { additionalProperties: s.json() },
  );
