import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of policy. Specify EBS_SNAPSHOT_MANAGEMENT to create a lifecycle policy that manages the
 * lifecycle of Amazon EBS snapshots. Specify IMAGE_MANAGEMENT to create a lifecycle policy that
 * manages the lifecycle of EBS-backed AMIs. Specify EVENT_BASED_POLICY to create an event-based
 * policy that performs specific actions when a defined event occurs in your Amazon Web Services
 * account. The default is EBS_SNAPSHOT_MANAGEMENT.
 */
export const PolicyTypePolicyDetails = {
  EbsSnapshotManagement: "EBS_SNAPSHOT_MANAGEMENT",
  ImageManagement: "IMAGE_MANAGEMENT",
  EventBasedPolicy: "EVENT_BASED_POLICY",
} as const;
export type PolicyTypePolicyDetails =
  | (typeof PolicyTypePolicyDetails)[keyof typeof PolicyTypePolicyDetails]
  | (string & {});

export const policyTypePolicyDetailsSchema: EnumSchema<PolicyTypePolicyDetails> =
  s.enumOf<PolicyTypePolicyDetails>(PolicyTypePolicyDetails);
