import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type Parameters = {
  /**
   * [Custom snapshot policies that target instances only] Indicates whether to exclude the root
   * volume from multi-volume snapshot sets. The default is false. If you specify true, then the
   * root volumes attached to targeted instances will be excluded from the multi-volume snapshot
   * sets created by the policy.
   */
  excludeBootVolume?: boolean;
  /**
   * [Custom AMI policies only] Indicates whether targeted instances are rebooted when the lifecycle
   * policy runs. true indicates that targeted instances are not rebooted when the policy runs.
   * false indicates that target instances are rebooted when the policy runs. The default is true
   * (instances are not rebooted).
   */
  noReboot?: boolean;
  /**
   * [Custom snapshot policies that target instances only] The tags used to identify data (non-root)
   * volumes to exclude from multi-volume snapshot sets. If you create a snapshot lifecycle policy
   * that targets instances and you specify tags for this parameter, then data volumes with the
   * specified tags that are attached to targeted instances will be excluded from the multi-volume
   * snapshot sets created by the policy.
   */
  excludeDataVolumeTags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parametersSchema: Schema<Parameters> = s.object<Parameters>(
  {
    excludeBootVolume: s.optional(s.boolean()),
    noReboot: s.optional(s.boolean()),
    excludeDataVolumeTags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      excludeBootVolume: "ExcludeBootVolume",
      noReboot: "NoReboot",
      excludeDataVolumeTags: "ExcludeDataVolumeTags",
    },
  },
  { additionalProperties: s.json() },
);
