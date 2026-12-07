import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { crossRegionCopyActionSchema, type CrossRegionCopyAction } from "./cross-region-copy-action.js";

export type Action = {
  /** A descriptive name for the action. */
  name: string;
  /** The rule for copying shared snapshots across Regions. */
  crossRegionCopy: CrossRegionCopyAction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionSchema: Schema<Action> = s.object<Action>(
  {
    name: s.string(),
    crossRegionCopy: s.array(s.lazy(() => crossRegionCopyActionSchema)),
    _keysMap: {
      name: "Name",
      crossRegionCopy: "CrossRegionCopy",
    },
  },
  { additionalProperties: s.json() },
);
