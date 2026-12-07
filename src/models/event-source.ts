import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventParametersSchema, type EventParameters } from "./event-parameters.js";

export type EventSource = {
  /**
   * The source of the event. Currently only managed CloudWatch Events rules are supported.
   *
   * @default "MANAGED_CWE"
   */
  type?: "MANAGED_CWE";
  parameters?: EventParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventSourceSchema: Schema<EventSource> = s.object<EventSource>(
  {
    type: s.defaulted(s.literal("MANAGED_CWE"), "MANAGED_CWE"),
    parameters: s.optional(s.lazy(() => eventParametersSchema)),
    _keysMap: {
      type: "Type",
      parameters: "Parameters",
    },
  },
  { additionalProperties: s.json() },
);
