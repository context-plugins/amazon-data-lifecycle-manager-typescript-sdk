import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventParameters = {
  /**
   * The type of event. Currently, only snapshot sharing events are supported.
   *
   * @default "shareSnapshot"
   */
  eventType?: "shareSnapshot";
  /**
   * The IDs of the Amazon Web Services accounts that can trigger policy by sharing snapshots with
   * your account. The policy only runs if one of the specified Amazon Web Services accounts shares
   * a snapshot with your account.
   */
  snapshotOwner: string[];
  /**
   * The snapshot description that can trigger the policy. The description pattern is specified
   * using a regular expression. The policy runs only if a snapshot with a description that matches
   * the specified pattern is shared with your account. For example, specifying ^.*Created for
   * policy: policy-1234567890abcdef0.*$ configures the policy to run only if snapshots created by
   * policy policy-1234567890abcdef0 are shared with your account.
   */
  descriptionRegex: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventParametersSchema: Schema<EventParameters> = s.object<EventParameters>(
  {
    eventType: s.defaulted(s.literal("shareSnapshot"), "shareSnapshot"),
    snapshotOwner: s.array(s.string()),
    descriptionRegex: s.string(),
    _keysMap: {
      eventType: "EventType",
      snapshotOwner: "SnapshotOwner",
      descriptionRegex: "DescriptionRegex",
    },
  },
  { additionalProperties: s.json() },
);
