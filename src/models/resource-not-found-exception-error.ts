import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceNotFoundExceptionError = {
  message?: string;
  code?: string;
  /** Value is the type of resource that was not found. */
  resourceType?: string;
  /** Value is a list of resource IDs that were not found. */
  resourceIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceNotFoundExceptionErrorSchema: Schema<ResourceNotFoundExceptionError> =
  s.object<ResourceNotFoundExceptionError>(
    {
      message: s.optional(s.string()),
      code: s.optional(s.string()),
      resourceType: s.optional(s.string()),
      resourceIds: s.optional(s.array(s.string())),
      _keysMap: {
        message: "Message",
        code: "Code",
        resourceType: "ResourceType",
        resourceIds: "ResourceIds",
      },
    },
    { additionalProperties: s.json() },
  );
