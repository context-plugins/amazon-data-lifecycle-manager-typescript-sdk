import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyDetailsSchema, type PolicyDetails } from "./policy-details.js";
import { stateSchema, type State } from "./state.js";

export type LifecyclePolicy = {
  /** The identifier of the lifecycle policy. */
  policyId?: string;
  /** The description of the lifecycle policy. */
  description?: string;
  /** The activation state of the lifecycle policy. */
  state?: State;
  /** The description of the status. */
  statusMessage?: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role used to run the operations specified by the
   * lifecycle policy.
   */
  executionRoleArn?: string;
  /** The local date and time when the lifecycle policy was created. */
  dateCreated?: Date;
  /** The local date and time when the lifecycle policy was last modified. */
  dateModified?: Date;
  policyDetails?: PolicyDetails;
  /** The tags. */
  tags?: Record<string, string>;
  /** The Amazon Resource Name (ARN) of the policy. */
  policyArn?: string;
  /**
   * Indicates whether the policy is a default lifecycle policy or a custom lifecycle policy. true -
   * the policy is a default policy. false - the policy is a custom policy.
   */
  defaultPolicy?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecyclePolicySchema: Schema<LifecyclePolicy> = s.object<LifecyclePolicy>(
  {
    policyId: s.optional(s.string()),
    description: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateSchema)),
    statusMessage: s.optional(s.string()),
    executionRoleArn: s.optional(s.string()),
    dateCreated: s.optional(s.dateTime()),
    dateModified: s.optional(s.dateTime()),
    policyDetails: s.optional(s.lazy(() => policyDetailsSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    policyArn: s.optional(s.string()),
    defaultPolicy: s.optional(s.boolean()),
    _keysMap: {
      policyId: "PolicyId",
      description: "Description",
      state: "State",
      statusMessage: "StatusMessage",
      executionRoleArn: "ExecutionRoleArn",
      dateCreated: "DateCreated",
      dateModified: "DateModified",
      policyDetails: "PolicyDetails",
      tags: "Tags",
      policyArn: "PolicyArn",
      defaultPolicy: "DefaultPolicy",
    },
  },
  { additionalProperties: s.json() },
);
