import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * [Custom snapshot policies only] Specifies the destination for snapshots created by the policy.
 * The allowed destinations depend on the location of the targeted resources. If the policy targets
 * resources in a Region, then you must create snapshots in the same Region as the source resource.
 * If the policy targets resources in a Local Zone, you can create snapshots in the same Local Zone
 * or in its parent Region. If the policy targets resources on an Outpost, then you can create
 * snapshots on the same Outpost or in its parent Region. Specify one of the following values: To
 * create snapshots in the sam
 */
export const Location = {
  Cloud: "CLOUD",
  OutpostLocal: "OUTPOST_LOCAL",
  LocalZone: "LOCAL_ZONE",
} as const;
export type Location = (typeof Location)[keyof typeof Location] | (string & {});

export const locationSchema: EnumSchema<Location> = s.enumOf<Location>(Location);
