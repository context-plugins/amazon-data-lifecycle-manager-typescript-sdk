import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the service used to execute the pre and/or post scripts. If you are using custom SSM
 * documents or automating application-consistent snapshots of SAP HANA workloads, specify
 * AWS_SYSTEMS_MANAGER. If you are automating VSS Backups, omit this parameter. Default:
 * AWS_SYSTEMS_MANAGER
 */
export const ExecutionHandlerService = {
  AwsSystemsManager: "AWS_SYSTEMS_MANAGER",
} as const;
export type ExecutionHandlerService =
  | (typeof ExecutionHandlerService)[keyof typeof ExecutionHandlerService]
  | (string & {});

export const executionHandlerServiceSchema: EnumSchema<ExecutionHandlerService> =
  s.enumOf<ExecutionHandlerService>(ExecutionHandlerService);
