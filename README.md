Test

# AC Logistics Frontend

Next.js frontend with Strapi GraphQL integration.

## 1. Installation

Ensure Strapi is running locally on `http://localhost:1337`.

Install dependencies:

```bash
pnpm install
```

Create a `.env.local` file in the project root:

```dotenv
STRAPI_API_URL=http://localhost:1337
STRAPI_API_TOKEN=your_strapi_api_token
STRAPI_MUTATION_TOKEN=your_strapi_mutation_token
```

- `STRAPI_API_TOKEN` — used for queries (read operations).
- `STRAPI_MUTATION_TOKEN` — used for mutations (write operations).
- Never commit real tokens to source control.

Generate GraphQL types from the running Strapi schema:

```bash
pnpm graphql:codegen
```

Start the dev server:

```bash
pnpm dev
```

---

## 2. Key Config Files

### `codegen.ts`

Controls GraphQL Code Generator. It:

- Loads the schema from `${STRAPI_API_URL}/graphql` using `STRAPI_API_TOKEN`.
- Scans all documents in `lib/graphql/**/*.{ts,tsx}` (excluding `generated/`).
- Outputs typed artifacts to `lib/graphql/generated/`.

```ts
// codegen.ts (summary)
schema: { [`${apiUrl}/graphql`]: { headers: { Authorization: `Bearer ${token}` } } },
documents: ["lib/graphql/**/*.{ts,tsx}", "!lib/graphql/generated/**/*"],
generates: { "lib/graphql/generated/": { preset: "client" } },
```

After running `pnpm graphql:codegen`, the following files are generated:

- `lib/graphql/generated/graphql.ts` — all operation and fragment types
- `lib/graphql/generated/gql.ts` — typed `gql` tag helper
- `lib/graphql/generated/index.ts` — barrel export
- `lib/graphql/generated/fragment-masking.ts` — fragment utilities

### `.graphqlrc.yml`

Enables GraphQL IntelliSense in VS Code (schema validation, autocomplete). Reload the window if IntelliSense is not working after codegen.

---

## 3. Writing a Fragment

Fragments are defined in `lib/graphql/fragments/` using `gql` from `graphql-tag`. Each fragment targets a specific GraphQL type.

```ts
// lib/graphql/fragments/globalFragments.ts
import { gql } from "graphql-tag";

export const MEDIA_FRAGMENT = gql`
  fragment MediaFragment on UploadFile {
    alternativeText
    url
    height
    width
  }
`;

export const CTA_FRAGMENT = gql`
  fragment CTAFragment on ComponentGlobalCta {
    label
    link {
      ...LinkFragment
    }
    variant
  }

  ${LINK_FRAGMENT}
`;
```

Fragments that reference other fragments must interpolate them at the bottom of the template string (e.g. `${LINK_FRAGMENT}`).

---

## 4. Writing a Query With Fragments

Queries are defined in `lib/graphql/queries/`. Import the fragments you need and interpolate them into the query document.

```ts
// lib/graphql/queries/layoutQuery.ts
import { gql } from "graphql-tag";
import * as GLOBAL from "@/lib/graphql/fragments/globalFragments";
import * as COLLECTION from "@/lib/graphql/fragments/collectionFragments";

export const HEADER_QUERY = gql`
  query Header {
    header {
      logoColored {
        ...MediaFragment
      }
      cta {
        ...CTAFragment
      }
      pages {
        ...PageForHeaderFragment
      }
    }
  }

  ${GLOBAL.MEDIA_FRAGMENT}
  ${GLOBAL.CTA_FRAGMENT}
  ${COLLECTION.PAGE_FOR_HEADER_FRAGMENT}
`;
```

Rules:
- Spread a fragment in the selection set with `...FragmentName`.
- Interpolate the fragment variable at the bottom with `${FRAGMENT_VARIABLE}`.
- Fragments that themselves reference other fragments do not need to be re-interpolated in the query — the dependency is already embedded in the fragment definition.

After adding or changing a query/fragment, re-run `pnpm graphql:codegen` to update the generated types.

---

## 5. Using a Query in a Service

Services live in `services/`. They import the typed query document and the generated response type, then call `graphql.fetch`.

```ts
// services/layout.service.ts
import { graphql } from "@/lib/graphql/client";
import { HeaderQuery } from "@/schemas";
import { HEADER_QUERY } from "@/lib/graphql/queries/layoutQuery";

export const getHeaderData = async () => {
  const data = await graphql.fetch<HeaderQuery>({ query: HEADER_QUERY });
  return data.header;
};
```

- The generic `<HeaderQuery>` types the response shape.
- `graphql.fetch` automatically attaches `Authorization`, sets `Content-Type`, and injects `status: "PUBLISHED"` into variables.
- For mutations, pass `isMutation: true` — the client will use `STRAPI_MUTATION_TOKEN` instead.

Query types are re-exported from `schemas/index.ts` for convenience:

```ts
// schemas/index.ts
export type { HeaderQuery, FooterQuery, NotFoundPageQuery } from "@/lib/graphql/generated/graphql";
```

---

## 6. Local Development Workflow

```bash
pnpm install          # install dependencies
pnpm graphql:codegen  # generate types (run after schema or query changes)
pnpm dev              # start Next.js dev server
```

While actively editing GraphQL documents, run in a separate terminal:

```bash
pnpm graphql:watch
```

---

## 7. Deployment / CI

```bash
pnpm install --frozen-lockfile
pnpm graphql:codegen
pnpm typecheck
pnpm build
```

Required environment variables in CI/deployment:

- `STRAPI_API_URL`
- `STRAPI_API_TOKEN`
- `STRAPI_MUTATION_TOKEN`

---

## 8. Troubleshooting

| Problem | Fix |
|---|---|
| `Missing STRAPI_API_URL` error during codegen | Add `STRAPI_API_URL` to `.env.local` |
| Schema fails to load | Ensure Strapi is running and reachable at `${STRAPI_API_URL}/graphql` |
| No IntelliSense in editor | Run `pnpm graphql:codegen` once, then reload the VS Code window |
| Type errors from stale types | Re-run `pnpm graphql:codegen` |

---

## 9. Useful Commands

```bash
pnpm dev              # start Next.js dev server
pnpm graphql:codegen  # generate GraphQL types and typed documents
pnpm graphql:watch    # regenerate GraphQL types on document changes
pnpm typecheck        # TypeScript check
pnpm build            # production build
```
