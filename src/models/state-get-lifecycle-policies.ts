import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StateGetLifecyclePolicies = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
  Error: "ERROR",
} as const;
export type StateGetLifecyclePolicies =
  | (typeof StateGetLifecyclePolicies)[keyof typeof StateGetLifecyclePolicies]
  | (string & {});

export const stateGetLifecyclePoliciesSchema: EnumSchema<StateGetLifecyclePolicies> =
  s.enumOf<StateGetLifecyclePolicies>(StateGetLifecyclePolicies);
