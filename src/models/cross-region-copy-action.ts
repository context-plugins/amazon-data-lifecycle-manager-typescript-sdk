import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  crossRegionCopyRetainRuleSchema,
  type CrossRegionCopyRetainRule,
} from "./cross-region-copy-retain-rule.js";
import { encryptionConfigurationSchema, type EncryptionConfiguration } from "./encryption-configuration.js";

export type CrossRegionCopyAction = {
  /** The target Region. */
  target: string;
  encryptionConfiguration: EncryptionConfiguration;
  retainRule?: CrossRegionCopyRetainRule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crossRegionCopyActionSchema: Schema<CrossRegionCopyAction> = s.object<CrossRegionCopyAction>(
  {
    target: s.string(),
    encryptionConfiguration: encryptionConfigurationSchema,
    retainRule: s.optional(s.lazy(() => crossRegionCopyRetainRuleSchema)),
    _keysMap: {
      target: "Target",
      encryptionConfiguration: "EncryptionConfiguration",
      retainRule: "RetainRule",
    },
  },
  { additionalProperties: s.json() },
);
