# Reference

> Source: [AmazonDataLifecycleManagerClient](src/client.ts)

## LifecyclePolicies

> Source: [LifecyclePolicies](src/resources/lifecycle-policies.ts)

<details>
<summary><code>createLifecyclePolicy(request?: LifecyclePolicies.CreateLifecyclePolicyRequest, options?: RequestOptions): ApiPromise&lt;CreateLifecyclePolicyResponse, LifecyclePolicies.CreateLifecyclePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Amazon Data Lifecycle Manager lifecycle policy. Amazon Data Lifecycle Manager supports the following policy types: Custom EBS snapshot policy Custom EBS-backed AMI policy Cross-account copy event policy Default policy for EBS snapshots Default policy for EBS-backed AMIs For more information, see Default policies vs custom policies. If you create a default policy, you can specify the request parameters either in the request body, or in the PolicyDetails request structure, but not both.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lifecyclePolicies.createLifecyclePolicy();
  // TODO: Handle 'response' of type CreateLifecyclePolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type LifecyclePolicies.CreateLifecyclePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lifecyclePolicies.createLifecyclePolicy().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateLifecyclePolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PoliciesRequest](src/models/policies-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lifecyclePolicies.createLifecyclePolicy(request)`

- **OnSuccess**: <code>[CreateLifecyclePolicyResponse](src/models/create-lifecycle-policy-response.ts)</code>
- **OnError**: throws <code>[LifecyclePolicies.CreateLifecyclePolicyError](src/resources/lifecycle-policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lifecyclePolicies.createLifecyclePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateLifecyclePolicyResponse, LifecyclePolicies.CreateLifecyclePolicyError&gt;</code>, with `result.value` of type <code>[CreateLifecyclePolicyResponse](src/models/create-lifecycle-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataLifecycleManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLifecyclePolicy(request: LifecyclePolicies.DeleteLifecyclePolicyRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, LifecyclePolicies.DeleteLifecyclePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified lifecycle policy and halts the automated operations that the policy specified. For more information about deleting a policy, see Delete lifecycle policies.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lifecyclePolicies.deleteLifecyclePolicy({ policyId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type LifecyclePolicies.DeleteLifecyclePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lifecyclePolicies
  .deleteLifecyclePolicy({ policyId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>policyId</code> | <code>string</code> | The identifier of the lifecycle policy. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lifecyclePolicies.deleteLifecyclePolicy(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[LifecyclePolicies.DeleteLifecyclePolicyError](src/resources/lifecycle-policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lifecyclePolicies.deleteLifecyclePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, LifecyclePolicies.DeleteLifecyclePolicyError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataLifecycleManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLifecyclePolicies(request?: LifecyclePolicies.GetLifecyclePoliciesRequest, options?: RequestOptions): ApiPromise&lt;GetLifecyclePoliciesResponse, LifecyclePolicies.GetLifecyclePoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets summary information about all or the specified data lifecycle policies. To get complete information about a policy, use GetLifecyclePolicy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lifecyclePolicies.getLifecyclePolicies();
  // TODO: Handle 'response' of type GetLifecyclePoliciesResponse
} catch (err) {
  // TODO: Handle 'err' of type LifecyclePolicies.GetLifecyclePoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lifecyclePolicies.getLifecyclePolicies().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetLifecyclePoliciesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>policyIds?</code> | <code>string[]</code> | The identifiers of the data lifecycle policies. |
| <code>state?</code> | <code>[StateGetLifecyclePolicies](src/models/state-get-lifecycle-policies.ts)</code> | The activation state. |
| <code>resourceTypes?</code> | <code>[ResourceType](src/models/resource-type.ts)[]</code> | The resource type. |
| <code>targetTags?</code> | <code>string[]</code> | The target tag for a policy. Tags are strings in the format key=value. |
| <code>tagsToAdd?</code> | <code>string[]</code> | The tags to add to objects created by the policy. Tags are strings in the format key=value. These user-defined tags are added in addition to the Amazon Web Services-added lifecycle tags. |
| <code>defaultPolicyType?</code> | <code>[DefaultPolicyType](src/models/default-policy-type.ts)</code> | [Default policies only] Specifies the type of default policy to get. Specify one of the following: VOLUME - To get only the default policy for EBS snapshots INSTANCE - To get only the default policy for EBS-backed AMIs ALL - To get all default policies |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lifecyclePolicies.getLifecyclePolicies(request)`

- **OnSuccess**: <code>[GetLifecyclePoliciesResponse](src/models/get-lifecycle-policies-response.ts)</code>
- **OnError**: throws <code>[LifecyclePolicies.GetLifecyclePoliciesError](src/resources/lifecycle-policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lifecyclePolicies.getLifecyclePolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetLifecyclePoliciesResponse, LifecyclePolicies.GetLifecyclePoliciesError&gt;</code>, with `result.value` of type <code>[GetLifecyclePoliciesResponse](src/models/get-lifecycle-policies-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataLifecycleManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLifecyclePolicy(request: LifecyclePolicies.GetLifecyclePolicyRequest, options?: RequestOptions): ApiPromise&lt;GetLifecyclePolicyResponse, LifecyclePolicies.GetLifecyclePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets detailed information about the specified lifecycle policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lifecyclePolicies.getLifecyclePolicy({ policyId: "some example string" });
  // TODO: Handle 'response' of type GetLifecyclePolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type LifecyclePolicies.GetLifecyclePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lifecyclePolicies
  .getLifecyclePolicy({ policyId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetLifecyclePolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>policyId</code> | <code>string</code> | The identifier of the lifecycle policy. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lifecyclePolicies.getLifecyclePolicy(request)`

- **OnSuccess**: <code>[GetLifecyclePolicyResponse](src/models/get-lifecycle-policy-response.ts)</code>
- **OnError**: throws <code>[LifecyclePolicies.GetLifecyclePolicyError](src/resources/lifecycle-policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lifecyclePolicies.getLifecyclePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetLifecyclePolicyResponse, LifecyclePolicies.GetLifecyclePolicyError&gt;</code>, with `result.value` of type <code>[GetLifecyclePolicyResponse](src/models/get-lifecycle-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataLifecycleManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateLifecyclePolicy(request: LifecyclePolicies.UpdateLifecyclePolicyRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, LifecyclePolicies.UpdateLifecyclePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified lifecycle policy. For more information about updating a policy, see Modify lifecycle policies.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lifecyclePolicies.updateLifecyclePolicy({ policyId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type LifecyclePolicies.UpdateLifecyclePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lifecyclePolicies
  .updateLifecyclePolicy({ policyId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>policyId</code> | <code>string</code> | The identifier of the lifecycle policy. |
| <code>body?</code> | <code>[PoliciesRequestUpdateLifecyclePolicy](src/models/policies-request-update-lifecycle-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lifecyclePolicies.updateLifecyclePolicy(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[LifecyclePolicies.UpdateLifecyclePolicyError](src/resources/lifecycle-policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lifecyclePolicies.updateLifecyclePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, LifecyclePolicies.UpdateLifecyclePolicyError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataLifecycleManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the tags for the specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataLifecycleManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds the specified tags to the specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataLifecycleManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified tags from the specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource. |
| <code>tagKeys</code> | <code>string[]</code> | The tag keys. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataLifecycleManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

