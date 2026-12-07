import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { intervalUnitCreateRuleSchema, type IntervalUnitCreateRule } from "./interval-unit-create-rule.js";
import { locationSchema, type Location } from "./location.js";
import { scriptSchema, type Script } from "./script.js";

export type CreateRule = {
  /**
   * [Custom snapshot policies only] Specifies the destination for snapshots created by the policy.
   * The allowed destinations depend on the location of the targeted resources. If the policy
   * targets resources in a Region, then you must create snapshots in the same Region as the source
   * resource. If the policy targets resources in a Local Zone, you can create snapshots in the same
   * Local Zone or in its parent Region. If the policy targets resources on an Outpost, then you can
   * create snapshots on the same Outpost or in its parent Region. Specify one of the following
   * values: To create snapshots in the sam
   */
  location?: Location;
  /** The interval between snapshots. The supported values are 1, 2, 3, 4, 6, 8, 12, and 24. */
  interval?: number;
  /** The interval unit. */
  intervalUnit?: IntervalUnitCreateRule;
  /**
   * The time, in UTC, to start the operation. The supported format is hh:mm. The operation occurs
   * within a one-hour window following the specified time. If you do not specify a time, Amazon
   * Data Lifecycle Manager selects a time within the next 24 hours.
   */
  times?: string[];
  /**
   * The schedule, as a Cron expression. The schedule interval must be between 1 hour and 1 year.
   * For more information, see the Cron expressions reference in the Amazon EventBridge User Guide.
   */
  cronExpression?: string;
  /**
   * [Custom snapshot policies that target instances only] Specifies pre and/or post scripts for a
   * snapshot lifecycle policy that targets instances. This is useful for creating
   * application-consistent snapshots, or for performing specific administrative tasks before or
   * after Amazon Data Lifecycle Manager initiates snapshot creation. For more information, see
   * Automating application-consistent snapshots with pre and post scripts.
   */
  scripts?: Script[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRuleSchema: Schema<CreateRule> = s.object<CreateRule>(
  {
    location: s.optional(s.lazy(() => locationSchema)),
    interval: s.optional(s.int()),
    intervalUnit: s.optional(s.lazy(() => intervalUnitCreateRuleSchema)),
    times: s.optional(s.array(s.string())),
    cronExpression: s.optional(s.string()),
    scripts: s.optional(s.array(s.lazy(() => scriptSchema))),
    _keysMap: {
      location: "Location",
      interval: "Interval",
      intervalUnit: "IntervalUnit",
      times: "Times",
      cronExpression: "CronExpression",
      scripts: "Scripts",
    },
  },
  { additionalProperties: s.json() },
);
