import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The activation state of the lifecycle policy. */
export const State = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
  Error: "ERROR",
} as const;
export type State = (typeof State)[keyof typeof State] | (string & {});

export const stateSchema: EnumSchema<State> = s.enumOf<State>(State);
