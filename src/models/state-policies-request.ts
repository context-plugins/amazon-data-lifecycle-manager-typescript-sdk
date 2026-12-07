import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The activation state of the lifecycle policy after creation. */
export const StatePoliciesRequest = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatePoliciesRequest =
  | (typeof StatePoliciesRequest)[keyof typeof StatePoliciesRequest]
  | (string & {});

export const statePoliciesRequestSchema: EnumSchema<StatePoliciesRequest> =
  s.enumOf<StatePoliciesRequest>(StatePoliciesRequest);
