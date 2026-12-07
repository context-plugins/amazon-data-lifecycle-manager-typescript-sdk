import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of policy. EBS_SNAPSHOT_MANAGEMENT indicates that the policy manages the lifecycle of
 * Amazon EBS snapshots. IMAGE_MANAGEMENT indicates that the policy manages the lifecycle of
 * EBS-backed AMIs. EVENT_BASED_POLICY indicates that the policy automates cross-account snapshot
 * copies for snapshots that are shared with your account.
 */
export const PolicyType = {
  EbsSnapshotManagement: "EBS_SNAPSHOT_MANAGEMENT",
  ImageManagement: "IMAGE_MANAGEMENT",
  EventBasedPolicy: "EVENT_BASED_POLICY",
} as const;
export type PolicyType = (typeof PolicyType)[keyof typeof PolicyType] | (string & {});

export const policyTypeSchema: EnumSchema<PolicyType> = s.enumOf<PolicyType>(PolicyType);
