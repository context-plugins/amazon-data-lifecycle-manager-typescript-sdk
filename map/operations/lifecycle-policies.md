<!-- Generated file — do not edit; regenerated with the SDK. -->

# LifecyclePolicies — operations

Accessor: `client.lifecyclePolicies` · Source: `src/resources/lifecycle-policies.ts` · 5 operations · Request and error types: namespace `LifecyclePolicies`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-data-lifecycle-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createLifecyclePolicy

- **Signature**: `createLifecyclePolicy(request?: LifecyclePolicies.CreateLifecyclePolicyRequest, options?: RequestOptions): ApiPromise<CreateLifecyclePolicyResponse, LifecyclePolicies.CreateLifecyclePolicyError>`
- **Wire**: `POST /policies`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateLifecyclePolicyResponse`
- **Error**: `AmazonDataLifecycleManagerError` with `kind: "api"`, an instance of `LifecyclePolicies.CreateLifecyclePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [429] `LimitExceededException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LifecyclePolicies.CreateLifecyclePolicyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PoliciesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PoliciesRequest` | `policiesRequestSchema` | `src/models/policies-request.ts` |
| `CreateLifecyclePolicyResponse` | `createLifecyclePolicyResponseSchema` | `src/models/create-lifecycle-policy-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |

### deleteLifecyclePolicy

- **Signature**: `deleteLifecyclePolicy(request: LifecyclePolicies.DeleteLifecyclePolicyRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, LifecyclePolicies.DeleteLifecyclePolicyError>`
- **Wire**: `DELETE /policies/{PolicyId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDataLifecycleManagerError` with `kind: "api"`, an instance of `LifecyclePolicies.DeleteLifecyclePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LifecyclePolicies.DeleteLifecyclePolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `policyId` | `path` | `PolicyId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### getLifecyclePolicies

- **Signature**: `getLifecyclePolicies(request?: LifecyclePolicies.GetLifecyclePoliciesRequest, options?: RequestOptions): ApiPromise<GetLifecyclePoliciesResponse, LifecyclePolicies.GetLifecyclePoliciesError>`
- **Wire**: `GET /policies`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetLifecyclePoliciesResponse`
- **Error**: `AmazonDataLifecycleManagerError` with `kind: "api"`, an instance of `LifecyclePolicies.GetLifecyclePoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LifecyclePolicies.GetLifecyclePoliciesRequest` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyIds` | `query` | `string[]` | no |
| `state` | `query` | `StateGetLifecyclePolicies` | no |
| `resourceTypes` | `query` | `ResourceType[]` | no |
| `targetTags` | `query` | `string[]` | no |
| `tagsToAdd` | `query` | `string[]` | no |
| `defaultPolicyType` | `query` | `DefaultPolicyType` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StateGetLifecyclePolicies` | `stateGetLifecyclePoliciesSchema` | `src/models/state-get-lifecycle-policies.ts` |
| `ResourceType` | `resourceTypeSchema` | `src/models/resource-type.ts` |
| `DefaultPolicyType` | `defaultPolicyTypeSchema` | `src/models/default-policy-type.ts` |
| `GetLifecyclePoliciesResponse` | `getLifecyclePoliciesResponseSchema` | `src/models/get-lifecycle-policies-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### getLifecyclePolicy

- **Signature**: `getLifecyclePolicy(request: LifecyclePolicies.GetLifecyclePolicyRequest, options?: RequestOptions): ApiPromise<GetLifecyclePolicyResponse, LifecyclePolicies.GetLifecyclePolicyError>`
- **Wire**: `GET /policies/{PolicyId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetLifecyclePolicyResponse`
- **Error**: `AmazonDataLifecycleManagerError` with `kind: "api"`, an instance of `LifecyclePolicies.GetLifecyclePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LifecyclePolicies.GetLifecyclePolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `policyId` | `path` | `PolicyId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetLifecyclePolicyResponse` | `getLifecyclePolicyResponseSchema` | `src/models/get-lifecycle-policy-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### updateLifecyclePolicy

- **Signature**: `updateLifecyclePolicy(request: LifecyclePolicies.UpdateLifecyclePolicyRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, LifecyclePolicies.UpdateLifecyclePolicyError>`
- **Wire**: `PATCH /policies/{PolicyId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDataLifecycleManagerError` with `kind: "api"`, an instance of `LifecyclePolicies.UpdateLifecyclePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [429] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LifecyclePolicies.UpdateLifecyclePolicyRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `policyId` | `path` | `PolicyId` | `string` | yes |
| `body` | `body` | — | `PoliciesRequestUpdateLifecyclePolicy` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PoliciesRequestUpdateLifecyclePolicy` | `policiesRequestUpdateLifecyclePolicySchema` | `src/models/policies-request-update-lifecycle-policy.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

