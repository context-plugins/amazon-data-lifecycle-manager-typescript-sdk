import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateLifecyclePolicyResponse = {
  /** The identifier of the lifecycle policy. */
  policyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLifecyclePolicyResponseSchema: Schema<CreateLifecyclePolicyResponse> =
  s.object<CreateLifecyclePolicyResponse>(
    {
      policyId: s.optional(s.string()),
      _keysMap: {
        policyId: "PolicyId",
      },
    },
    { additionalProperties: s.json() },
  );
