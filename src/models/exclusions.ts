import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type Exclusions = {
  /**
   * [Default policies for EBS snapshots only] Indicates whether to exclude volumes that are
   * attached to instances as the boot volume. If you exclude boot volumes, only volumes attached as
   * data (non-boot) volumes will be backed up by the policy. To exclude boot volumes, specify true.
   */
  excludeBootVolumes?: boolean;
  /**
   * [Default policies for EBS snapshots only] Specifies the volume types to exclude. Volumes of the
   * specified types will not be targeted by the policy.
   */
  excludeVolumeTypes?: string[];
  /**
   * [Default policies for EBS-backed AMIs only] Specifies whether to exclude volumes that have
   * specific tags.
   */
  excludeTags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exclusionsSchema: Schema<Exclusions> = s.object<Exclusions>(
  {
    excludeBootVolumes: s.optional(s.boolean()),
    excludeVolumeTypes: s.optional(s.array(s.string())),
    excludeTags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      excludeBootVolumes: "ExcludeBootVolumes",
      excludeVolumeTypes: "ExcludeVolumeTypes",
      excludeTags: "ExcludeTags",
    },
  },
  { additionalProperties: s.json() },
);
