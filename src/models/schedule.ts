import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { archiveRuleSchema, type ArchiveRule } from "./archive-rule.js";
import { createRuleSchema, type CreateRule } from "./create-rule.js";
import { crossRegionCopyRuleSchema, type CrossRegionCopyRule } from "./cross-region-copy-rule.js";
import { deprecateRuleSchema, type DeprecateRule } from "./deprecate-rule.js";
import { fastRestoreRuleSchema, type FastRestoreRule } from "./fast-restore-rule.js";
import { retainRuleSchema, type RetainRule } from "./retain-rule.js";
import { shareRuleSchema, type ShareRule } from "./share-rule.js";
import { tagSchema, type Tag } from "./tag.js";

export type Schedule = {
  /** The name of the schedule. */
  name?: string;
  /**
   * Copy all user-defined tags on a source volume to snapshots of the volume created by this
   * policy.
   */
  copyTags?: boolean;
  /**
   * The tags to apply to policy-created resources. These user-defined tags are in addition to the
   * Amazon Web Services-added lifecycle tags.
   */
  tagsToAdd?: Tag[];
  /**
   * [AMI policies and snapshot policies that target instances only] A collection of key/value pairs
   * with values determined dynamically when the policy is executed. Keys may be any valid Amazon
   * EC2 tag key. Values must be in one of the two following formats: $(instance-id) or
   * $(timestamp). Variable tags are only valid for EBS Snapshot Management – Instance policies.
   */
  variableTags?: Tag[];
  createRule?: CreateRule;
  retainRule?: RetainRule;
  fastRestoreRule?: FastRestoreRule;
  /**
   * Specifies a rule for copying snapshots or AMIs across Regions. You can't specify cross-Region
   * copy rules for policies that create snapshots on an Outpost or in a Local Zone. If the policy
   * creates snapshots in a Region, then snapshots can be copied to up to three Regions or Outposts.
   */
  crossRegionCopyRules?: CrossRegionCopyRule[];
  /**
   * [Custom snapshot policies only] The rule for sharing snapshots with other Amazon Web Services
   * accounts.
   */
  shareRules?: ShareRule[];
  deprecateRule?: DeprecateRule;
  archiveRule?: ArchiveRule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduleSchema: Schema<Schedule> = s.object<Schedule>(
  {
    name: s.optional(s.string()),
    copyTags: s.optional(s.boolean()),
    tagsToAdd: s.optional(s.array(s.lazy(() => tagSchema))),
    variableTags: s.optional(s.array(s.lazy(() => tagSchema))),
    createRule: s.optional(s.lazy(() => createRuleSchema)),
    retainRule: s.optional(s.lazy(() => retainRuleSchema)),
    fastRestoreRule: s.optional(s.lazy(() => fastRestoreRuleSchema)),
    crossRegionCopyRules: s.optional(s.array(s.lazy(() => crossRegionCopyRuleSchema))),
    shareRules: s.optional(s.array(s.lazy(() => shareRuleSchema))),
    deprecateRule: s.optional(s.lazy(() => deprecateRuleSchema)),
    archiveRule: s.optional(s.lazy(() => archiveRuleSchema)),
    _keysMap: {
      name: "Name",
      copyTags: "CopyTags",
      tagsToAdd: "TagsToAdd",
      variableTags: "VariableTags",
      createRule: "CreateRule",
      retainRule: "RetainRule",
      fastRestoreRule: "FastRestoreRule",
      crossRegionCopyRules: "CrossRegionCopyRules",
      shareRules: "ShareRules",
      deprecateRule: "DeprecateRule",
      archiveRule: "ArchiveRule",
    },
  },
  { additionalProperties: s.json() },
);
