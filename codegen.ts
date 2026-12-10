import type { CodegenConfig } from "@graphql-codegen/cli";

const apiUrl = process.env.STRAPI_API_URL;

if (!apiUrl) {
  throw new Error("Missing STRAPI_API_URL environment variable for GraphQL codegen");
}

const graphqlToken = process.env.STRAPI_API_TOKEN;

const config: CodegenConfig = {
  overwrite: true,
  schema: {
    [`${apiUrl}/graphql`]: {
      headers: graphqlToken
        ? {
            Authorization: `Bearer ${graphqlToken}`,
          }
        : {},
    },
  },
  documents: ["lib/graphql/**/*.{ts,tsx}", "!lib/graphql/generated/**/*"],
  generates: {
    "lib/graphql/generated/": {
      preset: "client",
      presetConfig: {
        gqlTagName: "gql",
        fragmentMasking: false,
      },
    },
  },
  ignoreNoDocuments: false,
};

export default config;
