import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";
import { crossRegionCopyTargetSchema, type CrossRegionCopyTarget } from "./cross-region-copy-target.js";
import { eventSourceSchema, type EventSource } from "./event-source.js";
import { exclusionsSchema, type Exclusions } from "./exclusions.js";
import { parametersSchema, type Parameters } from "./parameters.js";
import { policyLanguageSchema, type PolicyLanguage } from "./policy-language.js";
import { policyTypePolicyDetailsSchema, type PolicyTypePolicyDetails } from "./policy-type-policy-details.js";
import { resourceLocationSchema, type ResourceLocation } from "./resource-location.js";
import {
  resourceTypePolicyDetailsSchema,
  type ResourceTypePolicyDetails,
} from "./resource-type-policy-details.js";
import { resourceTypeSchema, type ResourceType } from "./resource-type.js";
import { scheduleSchema, type Schedule } from "./schedule.js";
import { tagSchema, type Tag } from "./tag.js";

export type PolicyDetails = {
  /**
   * The type of policy. Specify EBS_SNAPSHOT_MANAGEMENT to create a lifecycle policy that manages
   * the lifecycle of Amazon EBS snapshots. Specify IMAGE_MANAGEMENT to create a lifecycle policy
   * that manages the lifecycle of EBS-backed AMIs. Specify EVENT_BASED_POLICY to create an
   * event-based policy that performs specific actions when a defined event occurs in your Amazon
   * Web Services account. The default is EBS_SNAPSHOT_MANAGEMENT.
   */
  policyType?: PolicyTypePolicyDetails;
  /**
   * [Custom snapshot policies only] The target resource type for snapshot and AMI lifecycle
   * policies. Use VOLUME to create snapshots of individual volumes or use INSTANCE to create
   * multi-volume snapshots from the volumes for an instance.
   */
  resourceTypes?: ResourceType[];
  /**
   * [Custom snapshot and AMI policies only] The location of the resources to backup. If the source
   * resources are located in a Region, specify CLOUD. In this case, the policy targets all
   * resources of the specified type with matching target tags across all Availability Zones in the
   * Region. [Custom snapshot policies only] If the source resources are located in a Local Zone,
   * specify LOCAL_ZONE. In this case, the policy targets all resources of the specified type with
   * matching target tags across all Local Zones in the Region. If the source resources are located
   * on an Outpost in your account, specify OU
   */
  resourceLocations?: ResourceLocation[];
  /**
   * [Custom snapshot and AMI policies only] The single tag that identifies targeted resources for
   * this policy.
   */
  targetTags?: Tag[];
  /**
   * [Custom snapshot and AMI policies only] The schedules of policy-defined actions for snapshot
   * and AMI lifecycle policies. A policy can have up to four schedules—one mandatory schedule and
   * up to three optional schedules.
   */
  schedules?: Schedule[];
  parameters?: Parameters;
  eventSource?: EventSource;
  /**
   * [Event-based policies only] The actions to be performed when the event-based policy is
   * activated. You can specify only one action per policy.
   */
  actions?: Action[];
  /**
   * The type of policy to create. Specify one of the following: SIMPLIFIED To create a default
   * policy. STANDARD To create a custom policy.
   */
  policyLanguage?: PolicyLanguage;
  /**
   * [Default policies only] Specify the type of default policy to create. To create a default
   * policy for EBS snapshots, that creates snapshots of all volumes in the Region that do not have
   * recent backups, specify VOLUME. To create a default policy for EBS-backed AMIs, that creates
   * EBS-backed AMIs from all instances in the Region that do not have recent backups, specify
   * INSTANCE.
   */
  resourceType?: ResourceTypePolicyDetails;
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
   * [Default policies only] Specifies destination Regions for snapshot or AMI copies. You can
   * specify up to 3 destination Regions. If you do not want to create cross-Region copies, omit
   * this parameter.
   */
  crossRegionCopyTargets?: CrossRegionCopyTarget[];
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
  exclusions?: Exclusions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyDetailsSchema: Schema<PolicyDetails> = s.object<PolicyDetails>(
  {
    policyType: s.optional(s.lazy(() => policyTypePolicyDetailsSchema)),
    resourceTypes: s.optional(s.array(s.lazy(() => resourceTypeSchema))),
    resourceLocations: s.optional(s.array(s.lazy(() => resourceLocationSchema))),
    targetTags: s.optional(s.array(s.lazy(() => tagSchema))),
    schedules: s.optional(s.array(s.lazy(() => scheduleSchema))),
    parameters: s.optional(s.lazy(() => parametersSchema)),
    eventSource: s.optional(s.lazy(() => eventSourceSchema)),
    actions: s.optional(s.array(s.lazy(() => actionSchema))),
    policyLanguage: s.optional(s.lazy(() => policyLanguageSchema)),
    resourceType: s.optional(s.lazy(() => resourceTypePolicyDetailsSchema)),
    createInterval: s.optional(s.int()),
    retainInterval: s.optional(s.int()),
    copyTags: s.optional(s.boolean()),
    crossRegionCopyTargets: s.optional(s.array(s.lazy(() => crossRegionCopyTargetSchema))),
    extendDeletion: s.optional(s.boolean()),
    exclusions: s.optional(s.lazy(() => exclusionsSchema)),
    _keysMap: {
      policyType: "PolicyType",
      resourceTypes: "ResourceTypes",
      resourceLocations: "ResourceLocations",
      targetTags: "TargetTags",
      schedules: "Schedules",
      parameters: "Parameters",
      eventSource: "EventSource",
      actions: "Actions",
      policyLanguage: "PolicyLanguage",
      resourceType: "ResourceType",
      createInterval: "CreateInterval",
      retainInterval: "RetainInterval",
      copyTags: "CopyTags",
      crossRegionCopyTargets: "CrossRegionCopyTargets",
      extendDeletion: "ExtendDeletion",
      exclusions: "Exclusions",
    },
  },
  { additionalProperties: s.json() },
);
