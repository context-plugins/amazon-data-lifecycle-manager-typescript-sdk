import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { crossRegionCopyTargetSchema, type CrossRegionCopyTarget } from "./cross-region-copy-target.js";
import { defaultPolicySchema, type DefaultPolicy } from "./default-policy.js";
import { exclusionsSchema, type Exclusions } from "./exclusions.js";
import { policyDetailsSchema, type PolicyDetails } from "./policy-details.js";
import { statePoliciesRequestSchema, type StatePoliciesRequest } from "./state-policies-request.js";

export type PoliciesRequest = {
  /**
   * The Amazon Resource Name (ARN) of the IAM role used to run the operations specified by the
   * lifecycle policy.
   */
  executionRoleArn: string;
  /** A description of the lifecycle policy. The characters ^[0-9A-Za-z _-]+$ are supported. */
  description: string;
  /** The activation state of the lifecycle policy after creation. */
  state: StatePoliciesRequest;
  policyDetails?: PolicyDetails;
  /** The tags to apply to the lifecycle policy during creation. */
  tags?: Record<string, string>;
  /**
   * [Default policies only] Specify the type of default policy to create. To create a default
   * policy for EBS snapshots, that creates snapshots of all volumes in the Region that do not have
   * recent backups, specify VOLUME. To create a default policy for EBS-backed AMIs, that creates
   * EBS-backed AMIs from all instances in the Region that do not have recent backups, specify
   * INSTANCE.
   */
  defaultPolicy?: DefaultPolicy;
  /**
   * [Default policies only] Specifies how often the policy should run and create snapshots or AMIs.
   * The creation frequency can range from 1 to 7 days. If you do not specify a value, the default
   * is 1. Default: 1
   */
  createInterval?: number;
  /**
   * [Default policies only] Specifies how long the policy should retain snapshots or AMIs before
   * deleting them. The retention period can range from 2 to 14 days, but it must be greater than
   * the creation frequency to ensure that the policy retains at least 1 snapshot or AMI at any
   * given time. If you do not specify a value, the default is 7. Default: 7
   */
  retainInterval?: number;
  /**
   * [Default policies only] Indicates whether the policy should copy tags from the source resource
   * to the snapshot or AMI. If you do not specify a value, the default is false. Default: false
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

export const policiesRequestSchema: Schema<PoliciesRequest> = s.object<PoliciesRequest>(
  {
    executionRoleArn: s.string(),
    description: s.string(),
    state: statePoliciesRequestSchema,
    policyDetails: s.optional(s.lazy(() => policyDetailsSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    defaultPolicy: s.optional(s.lazy(() => defaultPolicySchema)),
    createInterval: s.optional(s.int()),
    retainInterval: s.optional(s.int()),
    copyTags: s.optional(s.boolean()),
    extendDeletion: s.optional(s.boolean()),
    crossRegionCopyTargets: s.optional(s.array(s.lazy(() => crossRegionCopyTargetSchema))),
    exclusions: s.optional(s.lazy(() => exclusionsSchema)),
    _keysMap: {
      executionRoleArn: "ExecutionRoleArn",
      description: "Description",
      state: "State",
      policyDetails: "PolicyDetails",
      tags: "Tags",
      defaultPolicy: "DefaultPolicy",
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
