import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of policy to create. Specify one of the following: SIMPLIFIED To create a default
 * policy. STANDARD To create a custom policy.
 */
export const PolicyLanguage = {
  Simplified: "SIMPLIFIED",
  Standard: "STANDARD",
} as const;
export type PolicyLanguage = (typeof PolicyLanguage)[keyof typeof PolicyLanguage] | (string & {});

export const policyLanguageSchema: EnumSchema<PolicyLanguage> = s.enumOf<PolicyLanguage>(PolicyLanguage);
