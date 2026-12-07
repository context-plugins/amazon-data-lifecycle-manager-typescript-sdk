import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Stage = {
  Pre: "PRE",
  Post: "POST",
} as const;
export type Stage = (typeof Stage)[keyof typeof Stage] | (string & {});

export const stageSchema: EnumSchema<Stage> = s.enumOf<Stage>(Stage);
