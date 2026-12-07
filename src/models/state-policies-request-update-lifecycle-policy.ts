import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The desired activation state of the lifecycle policy after creation. */
export const StatePoliciesRequestUpdateLifecyclePolicy = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatePoliciesRequestUpdateLifecyclePolicy =
  | (typeof StatePoliciesRequestUpdateLifecyclePolicy)[keyof typeof StatePoliciesRequestUpdateLifecyclePolicy]
  | (string & {});

export const statePoliciesRequestUpdateLifecyclePolicySchema: EnumSchema<StatePoliciesRequestUpdateLifecyclePolicy> =
  s.enumOf<StatePoliciesRequestUpdateLifecyclePolicy>(StatePoliciesRequestUpdateLifecyclePolicy);
