import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ResourceLocation = {
  Cloud: "CLOUD",
  Outpost: "OUTPOST",
  LocalZone: "LOCAL_ZONE",
} as const;
export type ResourceLocation = (typeof ResourceLocation)[keyof typeof ResourceLocation] | (string & {});

export const resourceLocationSchema: EnumSchema<ResourceLocation> =
  s.enumOf<ResourceLocation>(ResourceLocation);
