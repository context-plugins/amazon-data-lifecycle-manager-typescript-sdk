import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lifecyclePolicySummarySchema, type LifecyclePolicySummary } from "./lifecycle-policy-summary.js";

export type GetLifecyclePoliciesResponse = {
  /** Summary information about the lifecycle policies. */
  policies?: LifecyclePolicySummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLifecyclePoliciesResponseSchema: Schema<GetLifecyclePoliciesResponse> =
  s.object<GetLifecyclePoliciesResponse>(
    {
      policies: s.optional(s.array(s.lazy(() => lifecyclePolicySummarySchema))),
      _keysMap: {
        policies: "Policies",
      },
    },
    { additionalProperties: s.json() },
  );
