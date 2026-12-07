import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The interval unit. */
export const IntervalUnitCreateRule = {
  Hours: "HOURS",
} as const;
export type IntervalUnitCreateRule =
  | (typeof IntervalUnitCreateRule)[keyof typeof IntervalUnitCreateRule]
  | (string & {});

export const intervalUnitCreateRuleSchema: EnumSchema<IntervalUnitCreateRule> =
  s.enumOf<IntervalUnitCreateRule>(IntervalUnitCreateRule);
