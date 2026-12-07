import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unshareIntervalUnitSchema, type UnshareIntervalUnit } from "./unshare-interval-unit.js";

export type ShareRule = {
  /** The IDs of the Amazon Web Services accounts with which to share the snapshots. */
  targetAccounts: string[];
  /**
   * The period after which snapshots that are shared with other Amazon Web Services accounts are
   * automatically unshared.
   */
  unshareInterval?: number;
  /** The unit of time for the automatic unsharing interval. */
  unshareIntervalUnit?: UnshareIntervalUnit;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const shareRuleSchema: Schema<ShareRule> = s.object<ShareRule>(
  {
    targetAccounts: s.array(s.string()),
    unshareInterval: s.optional(s.int()),
    unshareIntervalUnit: s.optional(s.lazy(() => unshareIntervalUnitSchema)),
    _keysMap: {
      targetAccounts: "TargetAccounts",
      unshareInterval: "UnshareInterval",
      unshareIntervalUnit: "UnshareIntervalUnit",
    },
  },
  { additionalProperties: s.json() },
);
