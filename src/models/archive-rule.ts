import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { archiveRetainRuleSchema, type ArchiveRetainRule } from "./archive-retain-rule.js";

export type ArchiveRule = {
  retainRule: ArchiveRetainRule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const archiveRuleSchema: Schema<ArchiveRule> = s.object<ArchiveRule>(
  {
    retainRule: archiveRetainRuleSchema,
    _keysMap: {
      retainRule: "RetainRule",
    },
  },
  { additionalProperties: s.json() },
);
