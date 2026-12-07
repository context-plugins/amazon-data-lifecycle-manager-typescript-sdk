import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DefaultPolicyType = {
  Volume: "VOLUME",
  Instance: "INSTANCE",
  All: "ALL",
} as const;
export type DefaultPolicyType = (typeof DefaultPolicyType)[keyof typeof DefaultPolicyType] | (string & {});

export const defaultPolicyTypeSchema: EnumSchema<DefaultPolicyType> =
  s.enumOf<DefaultPolicyType>(DefaultPolicyType);
