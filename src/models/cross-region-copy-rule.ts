import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  crossRegionCopyDeprecateRuleSchema,
  type CrossRegionCopyDeprecateRule,
} from "./cross-region-copy-deprecate-rule.js";
import {
  crossRegionCopyRetainRuleSchema,
  type CrossRegionCopyRetainRule,
} from "./cross-region-copy-retain-rule.js";

export type CrossRegionCopyRule = {
  /**
   * Use this parameter for AMI policies only. For snapshot policies, use Target instead. For
   * snapshot policies created before the Target parameter was introduced, this parameter indicates
   * the target Region for snapshot copies. [Custom AMI policies only] The target Region or the
   * Amazon Resource Name (ARN) of the target Outpost for the snapshot copies.
   */
  targetRegion?: string;
  /**
   * Use this parameter for snapshot policies only. For AMI policies, use TargetRegion instead.
   * [Custom snapshot policies only] The target Region or the Amazon Resource Name (ARN) of the
   * target Outpost for the snapshot copies.
   */
  target?: string;
  /**
   * To encrypt a copy of an unencrypted snapshot if encryption by default is not enabled, enable
   * encryption using this parameter. Copies of encrypted snapshots are encrypted, even if this
   * parameter is false or if encryption by default is not enabled.
   */
  encrypted: boolean;
  /**
   * The Amazon Resource Name (ARN) of the KMS key to use for EBS encryption. If this parameter is
   * not specified, the default KMS key for the account is used.
   */
  cmkArn?: string;
  /**
   * Indicates whether to copy all user-defined tags from the source snapshot or AMI to the
   * cross-Region copy.
   */
  copyTags?: boolean;
  retainRule?: CrossRegionCopyRetainRule;
  deprecateRule?: CrossRegionCopyDeprecateRule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crossRegionCopyRuleSchema: Schema<CrossRegionCopyRule> = s.object<CrossRegionCopyRule>(
  {
    targetRegion: s.optional(s.string()),
    target: s.optional(s.string()),
    encrypted: s.boolean(),
    cmkArn: s.optional(s.string()),
    copyTags: s.optional(s.boolean()),
    retainRule: s.optional(s.lazy(() => crossRegionCopyRetainRuleSchema)),
    deprecateRule: s.optional(s.lazy(() => crossRegionCopyDeprecateRuleSchema)),
    _keysMap: {
      targetRegion: "TargetRegion",
      target: "Target",
      encrypted: "Encrypted",
      cmkArn: "CmkArn",
      copyTags: "CopyTags",
      retainRule: "RetainRule",
      deprecateRule: "DeprecateRule",
    },
  },
  { additionalProperties: s.json() },
);
