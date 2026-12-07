import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EncryptionConfiguration = {
  /**
   * To encrypt a copy of an unencrypted snapshot when encryption by default is not enabled, enable
   * encryption using this parameter. Copies of encrypted snapshots are encrypted, even if this
   * parameter is false or when encryption by default is not enabled.
   */
  encrypted: boolean;
  /**
   * The Amazon Resource Name (ARN) of the KMS key to use for EBS encryption. If this parameter is
   * not specified, the default KMS key for the account is used.
   */
  cmkArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const encryptionConfigurationSchema: Schema<EncryptionConfiguration> =
  s.object<EncryptionConfiguration>(
    {
      encrypted: s.boolean(),
      cmkArn: s.optional(s.string()),
      _keysMap: {
        encrypted: "Encrypted",
        cmkArn: "CmkArn",
      },
    },
    { additionalProperties: s.json() },
  );
