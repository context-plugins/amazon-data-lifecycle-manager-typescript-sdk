import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyTypeSchema, type PolicyType } from "./policy-type.js";
import { stateSchema, type State } from "./state.js";

export type LifecyclePolicySummary = {
  /** The identifier of the lifecycle policy. */
  policyId?: string;
  /** The description of the lifecycle policy. */
  description?: string;
  /** The activation state of the lifecycle policy. */
  state?: State;
  /** The tags. */
  tags?: Record<string, string>;
  /**
   * The type of policy. EBS_SNAPSHOT_MANAGEMENT indicates that the policy manages the lifecycle of
   * Amazon EBS snapshots. IMAGE_MANAGEMENT indicates that the policy manages the lifecycle of
   * EBS-backed AMIs. EVENT_BASED_POLICY indicates that the policy automates cross-account snapshot
   * copies for snapshots that are shared with your account.
   */
  policyType?: PolicyType;
  /**
   * [Default policies only] The type of default policy. Values include: VOLUME - Default policy for
   * EBS snapshots INSTANCE - Default policy for EBS-backed AMIs
   */
  defaultPolicy?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecyclePolicySummarySchema: Schema<LifecyclePolicySummary> = s.object<LifecyclePolicySummary>(
  {
    policyId: s.optional(s.string()),
    description: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    policyType: s.optional(s.lazy(() => policyTypeSchema)),
    defaultPolicy: s.optional(s.boolean()),
    _keysMap: {
      policyId: "PolicyId",
      description: "Description",
      state: "State",
      tags: "Tags",
      policyType: "PolicyType",
      defaultPolicy: "DefaultPolicy",
    },
  },
  { additionalProperties: s.json() },
);
