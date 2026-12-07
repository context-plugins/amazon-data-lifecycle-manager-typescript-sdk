import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createLifecyclePolicyResponseSchema,
  type CreateLifecyclePolicyResponse,
} from "../models/create-lifecycle-policy-response.js";
import { defaultPolicyTypeSchema, type DefaultPolicyType } from "../models/default-policy-type.js";
import {
  getLifecyclePoliciesResponseSchema,
  type GetLifecyclePoliciesResponse,
} from "../models/get-lifecycle-policies-response.js";
import {
  getLifecyclePolicyResponseSchema,
  type GetLifecyclePolicyResponse,
} from "../models/get-lifecycle-policy-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import {
  policiesRequestUpdateLifecyclePolicySchema,
  type PoliciesRequestUpdateLifecyclePolicy,
} from "../models/policies-request-update-lifecycle-policy.js";
import { policiesRequestSchema, type PoliciesRequest } from "../models/policies-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { resourceTypeSchema, type ResourceType } from "../models/resource-type.js";
import {
  stateGetLifecyclePoliciesSchema,
  type StateGetLifecyclePolicies,
} from "../models/state-get-lifecycle-policies.js";
import type { Servers } from "../servers.js";

export class LifecyclePolicies {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Lifecycle Policy
   *
   * @remarks
   * Creates an Amazon Data Lifecycle Manager lifecycle policy. Amazon Data Lifecycle Manager
   * supports the following policy types: Custom EBS snapshot policy Custom EBS-backed AMI policy
   * Cross-account copy event policy Default policy for EBS snapshots Default policy for EBS-backed
   * AMIs For more information, see Default policies vs custom policies. If you create a default
   * policy, you can specify the request parameters either in the request body, or in the
   * PolicyDetails request structure, but not both.
   *
   * @returns Success
   *
   * @throws {@link LifecyclePolicies.CreateLifecyclePolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataLifecycleManagerError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createLifecyclePolicy(
    request: LifecyclePolicies.CreateLifecyclePolicyRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateLifecyclePolicyResponse, LifecyclePolicies.CreateLifecyclePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/policies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => policiesRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createLifecyclePolicyResponseSchema },
        errorFactory: LifecyclePolicies.CreateLifecyclePolicyError,
      },
      options,
    );
  }

  /**
   * Delete Lifecycle Policy
   *
   * @remarks
   * Deletes the specified lifecycle policy and halts the automated operations that the policy
   * specified. For more information about deleting a policy, see Delete lifecycle policies.
   *
   * @returns Success
   *
   * @throws {@link LifecyclePolicies.DeleteLifecyclePolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataLifecycleManagerError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteLifecyclePolicy(
    request: LifecyclePolicies.DeleteLifecyclePolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, LifecyclePolicies.DeleteLifecyclePolicyError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/policies/{PolicyId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PolicyId", value: request.policyId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: LifecyclePolicies.DeleteLifecyclePolicyError,
      },
      options,
    );
  }

  /**
   * Get Lifecycle Policies
   *
   * @remarks
   * Gets summary information about all or the specified data lifecycle policies. To get complete
   * information about a policy, use GetLifecyclePolicy.
   *
   * @returns Success
   *
   * @throws {@link LifecyclePolicies.GetLifecyclePoliciesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataLifecycleManagerError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getLifecyclePolicies(
    request: LifecyclePolicies.GetLifecyclePoliciesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetLifecyclePoliciesResponse, LifecyclePolicies.GetLifecyclePoliciesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/policies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "policyIds", value: request.policyIds, schema: s.optional(s.array(s.string())) },
          {
            name: "state",
            value: request.state,
            schema: s.optional(s.lazy(() => stateGetLifecyclePoliciesSchema)),
          },
          {
            name: "resourceTypes",
            value: request.resourceTypes,
            schema: s.optional(s.array(s.lazy(() => resourceTypeSchema))),
          },
          { name: "targetTags", value: request.targetTags, schema: s.optional(s.array(s.string())) },
          { name: "tagsToAdd", value: request.tagsToAdd, schema: s.optional(s.array(s.string())) },
          {
            name: "defaultPolicyType",
            value: request.defaultPolicyType,
            schema: s.optional(s.lazy(() => defaultPolicyTypeSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getLifecyclePoliciesResponseSchema },
        errorFactory: LifecyclePolicies.GetLifecyclePoliciesError,
      },
      options,
    );
  }

  /**
   * Get Lifecycle Policy
   *
   * @remarks
   * Gets detailed information about the specified lifecycle policy.
   *
   * @returns Success
   *
   * @throws {@link LifecyclePolicies.GetLifecyclePolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataLifecycleManagerError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getLifecyclePolicy(
    request: LifecyclePolicies.GetLifecyclePolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<GetLifecyclePolicyResponse, LifecyclePolicies.GetLifecyclePolicyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/policies/{PolicyId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PolicyId", value: request.policyId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getLifecyclePolicyResponseSchema },
        errorFactory: LifecyclePolicies.GetLifecyclePolicyError,
      },
      options,
    );
  }

  /**
   * Update Lifecycle Policy
   *
   * @remarks
   * Updates the specified lifecycle policy. For more information about updating a policy, see
   * Modify lifecycle policies.
   *
   * @returns Success
   *
   * @throws {@link LifecyclePolicies.UpdateLifecyclePolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataLifecycleManagerError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateLifecyclePolicy(
    request: LifecyclePolicies.UpdateLifecyclePolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, LifecyclePolicies.UpdateLifecyclePolicyError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/policies/{PolicyId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PolicyId", value: request.policyId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => policiesRequestUpdateLifecyclePolicySchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: LifecyclePolicies.UpdateLifecyclePolicyError,
      },
      options,
    );
  }
}

export namespace LifecyclePolicies {
  export type CreateLifecyclePolicyRequest = {
    body?: PoliciesRequest;
  };

  export class CreateLifecyclePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateLifecyclePolicyError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
    ];
  }

  export type DeleteLifecyclePolicyRequest = {
    /** The identifier of the lifecycle policy. */
    policyId: string;
  };

  export class DeleteLifecyclePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLifecyclePolicyError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type GetLifecyclePoliciesRequest = {
    /** The identifiers of the data lifecycle policies. */
    policyIds?: string[];
    /** The activation state. */
    state?: StateGetLifecyclePolicies;
    /** The resource type. */
    resourceTypes?: ResourceType[];
    /** The target tag for a policy. Tags are strings in the format key=value. */
    targetTags?: string[];
    /**
     * The tags to add to objects created by the policy. Tags are strings in the format key=value.
     * These user-defined tags are added in addition to the Amazon Web Services-added lifecycle
     * tags.
     */
    tagsToAdd?: string[];
    /**
     * [Default policies only] Specifies the type of default policy to get. Specify one of the
     * following: VOLUME - To get only the default policy for EBS snapshots INSTANCE - To get only
     * the default policy for EBS-backed AMIs ALL - To get all default policies
     */
    defaultPolicyType?: DefaultPolicyType;
  };

  export class GetLifecyclePoliciesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLifecyclePoliciesError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type GetLifecyclePolicyRequest = {
    /** The identifier of the lifecycle policy. */
    policyId: string;
  };

  export class GetLifecyclePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLifecyclePolicyError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type UpdateLifecyclePolicyRequest = {
    /** The identifier of the lifecycle policy. */
    policyId: string;
    body?: PoliciesRequestUpdateLifecyclePolicy;
  };

  export class UpdateLifecyclePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateLifecyclePolicyError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }
}
