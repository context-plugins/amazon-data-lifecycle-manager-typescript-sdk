import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidRequestExceptionError = {
  message?: string;
  code?: string;
  /** The request omitted one or more required parameters. */
  requiredParameters?: string[];
  /** The request included parameters that cannot be provided together. */
  mutuallyExclusiveParameters?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidRequestExceptionErrorSchema: Schema<InvalidRequestExceptionError> =
  s.object<InvalidRequestExceptionError>(
    {
      message: s.optional(s.string()),
      code: s.optional(s.string()),
      requiredParameters: s.optional(s.array(s.string())),
      mutuallyExclusiveParameters: s.optional(s.array(s.string())),
      _keysMap: {
        message: "Message",
        code: "Code",
        requiredParameters: "RequiredParameters",
        mutuallyExclusiveParameters: "MutuallyExclusiveParameters",
      },
    },
    { additionalProperties: s.json() },
  );
