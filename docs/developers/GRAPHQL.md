<!-- SPDX-License-Identifier: Apache-2.0 -->
# GraphQL gateway roadmap

The proposed gateway would let a client look up a service and retrieve a receipt
through one typed interface. The [HTTP API reference](https://holdings.a-11-oy.com/docs-site/api/)
lists GraphQL on the roadmap. No public GraphQL endpoint or client setup is
documented here. For an integration today, choose a documented HTTP route and
check its availability and authorization requirements separately.

## Proposed read schema

This design sketch describes the fields a client could request. The server
would return `null` for a missing service or receipt.

```graphql
scalar DateTime

type Flagship {
  id: ID!
  name: String!
}

type Receipt {
  hash: String!
  prevHash: String
  signedAt: DateTime!
}

type Query {
  flagship(id: ID!): Flagship
  receipt(hash: String!): Receipt
}
```

## Example query for schema review

```graphql
query Lookup($id: ID!, $hash: String!) {
  flagship(id: $id) { id name }
  receipt(hash: $hash) { hash prevHash signedAt }
}
```

The two lookups are independent. To associate a receipt with a service, a client
would need to verify the signed payload and signer identity. The hash and
timestamp fields alone cannot establish that relationship.

Before publishing a client quickstart, link the source commit and deployed
schema, document authentication and authorization, and test successful,
missing, and denied lookups against the identified deployment.
