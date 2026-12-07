import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CrossRegionCopyTarget = {
  /** The target Region, for example us-east-1. */
  targetRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crossRegionCopyTargetSchema: Schema<CrossRegionCopyTarget> = s.object<CrossRegionCopyTarget>(
  {
    targetRegion: s.optional(s.string()),
    _keysMap: {
      targetRegion: "TargetRegion",
    },
  },
  { additionalProperties: s.json() },
);
