import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lifecyclePolicySchema, type LifecyclePolicy } from "./lifecycle-policy.js";

export type GetLifecyclePolicyResponse = {
  policy?: LifecyclePolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLifecyclePolicyResponseSchema: Schema<GetLifecyclePolicyResponse> =
  s.object<GetLifecyclePolicyResponse>(
    {
      policy: s.optional(s.lazy(() => lifecyclePolicySchema)),
      _keysMap: {
        policy: "Policy",
      },
    },
    { additionalProperties: s.json() },
  );
