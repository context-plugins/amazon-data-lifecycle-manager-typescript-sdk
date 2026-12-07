import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * [Default policies only] Specify the type of default policy to create. To create a default policy
 * for EBS snapshots, that creates snapshots of all volumes in the Region that do not have recent
 * backups, specify VOLUME. To create a default policy for EBS-backed AMIs, that creates EBS-backed
 * AMIs from all instances in the Region that do not have recent backups, specify INSTANCE.
 */
export const DefaultPolicy = {
  Volume: "VOLUME",
  Instance: "INSTANCE",
} as const;
export type DefaultPolicy = (typeof DefaultPolicy)[keyof typeof DefaultPolicy] | (string & {});

export const defaultPolicySchema: EnumSchema<DefaultPolicy> = s.enumOf<DefaultPolicy>(DefaultPolicy);
