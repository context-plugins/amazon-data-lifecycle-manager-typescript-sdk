import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { crossRegionCopyTargetSchema, type CrossRegionCopyTarget } from "./cross-region-copy-target.js";
import { exclusionsSchema, type Exclusions } from "./exclusions.js";
import { policyDetailsSchema, type PolicyDetails } from "./policy-details.js";
import {
  statePoliciesRequestUpdateLifecyclePolicySchema,
  type StatePoliciesRequestUpdateLifecyclePolicy,
} from "./state-policies-request-update-lifecycle-policy.js";

export type PoliciesRequestUpdateLifecyclePolicy = {
  /**
   * The Amazon Resource Name (ARN) of the IAM role used to run the operations specified by the
   * lifecycle policy.
   */
  executionRoleArn?: string;
  /** The desired activation state of the lifecycle policy after creation. */
  state?: StatePoliciesRequestUpdateLifecyclePolicy;
  /** A description of the lifecycle policy. */
  description?: string;
  policyDetails?: PolicyDetails;
  /**
   * [Default policies only] Specifies how often the policy should run and create snapshots or AMIs.
   * The creation frequency can range from 1 to 7 days.
   */
  createInterval?: number;
  /**
   * [Default policies only] Specifies how long the policy should retain snapshots or AMIs before
   * deleting them. The retention period can range from 2 to 14 days, but it must be greater than
   * the creation frequency to ensure that the policy retains at least 1 snapshot or AMI at any
   * given time.
   */
  retainInterval?: number;
  /**
   * [Default policies only] Indicates whether the policy should copy tags from the source resource
   * to the snapshot or AMI.
   */
  copyTags?: boolean;
  /**
   * [Default policies only] Defines the snapshot or AMI retention behavior for the policy if the
   * source volume or instance is deleted, or if the policy enters the error, disabled, or deleted
   * state. By default (ExtendDeletion=false): If a source resource is deleted, Amazon Data
   * Lifecycle Manager will continue to delete previously created snapshots or AMIs, up to but not
   * including the last one, based on the specified retention period. If you want Amazon Data
   * Lifecycle Manager to delete all snapshots or AMIs, including the last one, specify true. If a
   * policy enters the error, disabled, or deleted sta
   */
  extendDeletion?: boolean;
  /**
   * [Default policies only] Specifies destination Regions for snapshot or AMI copies. You can
   * specify up to 3 destination Regions. If you do not want to create cross-Region copies, omit
   * this parameter.
   */
  crossRegionCopyTargets?: CrossRegionCopyTarget[];
  exclusions?: Exclusions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policiesRequestUpdateLifecyclePolicySchema: Schema<PoliciesRequestUpdateLifecyclePolicy> =
  s.object<PoliciesRequestUpdateLifecyclePolicy>(
    {
      executionRoleArn: s.optional(s.string()),
      state: s.optional(s.lazy(() => statePoliciesRequestUpdateLifecyclePolicySchema)),
      description: s.optional(s.string()),
      policyDetails: s.optional(s.lazy(() => policyDetailsSchema)),
      createInterval: s.optional(s.int()),
      retainInterval: s.optional(s.int()),
      copyTags: s.optional(s.boolean()),
      extendDeletion: s.optional(s.boolean()),
      crossRegionCopyTargets: s.optional(s.array(s.lazy(() => crossRegionCopyTargetSchema))),
      exclusions: s.optional(s.lazy(() => exclusionsSchema)),
      _keysMap: {
        executionRoleArn: "ExecutionRoleArn",
        state: "State",
        description: "Description",
        policyDetails: "PolicyDetails",
        createInterval: "CreateInterval",
        retainInterval: "RetainInterval",
        copyTags: "CopyTags",
        extendDeletion: "ExtendDeletion",
        crossRegionCopyTargets: "CrossRegionCopyTargets",
        exclusions: "Exclusions",
      },
    },
    { additionalProperties: s.json() },
  );
