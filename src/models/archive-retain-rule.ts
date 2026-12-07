import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { retentionArchiveTierSchema, type RetentionArchiveTier } from "./retention-archive-tier.js";

export type ArchiveRetainRule = {
  retentionArchiveTier: RetentionArchiveTier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const archiveRetainRuleSchema: Schema<ArchiveRetainRule> = s.object<ArchiveRetainRule>(
  {
    retentionArchiveTier: retentionArchiveTierSchema,
    _keysMap: {
      retentionArchiveTier: "RetentionArchiveTier",
    },
  },
  { additionalProperties: s.json() },
);
