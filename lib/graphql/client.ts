import { getRequiredEnv } from "../env.util";
import { print } from "graphql";
import type {
  GraphqlParams,
  GraphqlOptions,
  GraphqlRequest,
  Variables,
  HeadersInit,
} from "@/types/graphql.types";

function createGraphqlClient() {
  const apiUrl = getRequiredEnv("STRAPI_API_URL");
  const apiToken = getRequiredEnv("STRAPI_API_TOKEN");
  const mutationToken = getRequiredEnv("STRAPI_MUTATION_TOKEN");
  const graphqlUrl = `${apiUrl}/graphql`;
  const baseContentType = "application/json";

  const baseHeader: HeadersInit = {
    "Content-Type": baseContentType,
    Authorization: `Bearer ${apiToken}`,
  };

  const mutationHeader: HeadersInit = {
    "Content-Type": baseContentType,
    Authorization: `Bearer ${mutationToken}`,
  };

  const buildBody = <TResult = unknown, TVariables = Variables>(
    params: GraphqlParams<TResult, TVariables>
  ) => {
    const { query, variables } = params;
    const normalizedQuery = typeof query === "string" ? query : print(query);

    return JSON.stringify({
      query: normalizedQuery,
      variables: {
        ...variables,
        status: "PUBLISHED",
      },
    });
  };

  const buildOptions = <TResult = unknown, TVariables = Variables>(
    options: GraphqlOptions<TResult, TVariables>
  ) => {
    return {
      method: "POST",
      headers: options.isMutation ? mutationHeader : baseHeader,
    };
  };

  const request: GraphqlRequest = async <
    TResult = unknown,
    TVariables = Variables,
  >({
    query,
    variables,
    isMutation = false,
    next,
  }: GraphqlOptions<TResult, TVariables>) => {
    try {
      const body = buildBody({ query, variables });
      const options = buildOptions({ query, variables, isMutation });
      const res = await fetch(graphqlUrl, { body, ...options, next });

      if (!res.ok) {
        throw new Error(await res.text());
      }
      
      const data = (await res.json()) as {
        data?: TResult;
        errors?: Array<{ message: string }>;
      };

      if (data.errors) {
        throw new Error(data.errors.map((error) => error.message).join("; "));
      }

      if (!data.data) {
        throw new Error("GraphQL response did not include a data payload");
      }

      return data.data;
    } catch (error) {
      const err = error as Error;
      throw new Error(
        `Failed GraphQL fetching: ${err?.message ?? "Server Error"}`
      );
    }
  };

  return {
    fetch: <TResult = unknown, TVariables = Variables>(
      params: GraphqlParams<TResult, TVariables>
    ) => request<TResult, TVariables>({ ...params, isMutation: false }),
    mutate: <TResult = unknown, TVariables = Variables>(
      params: GraphqlParams<TResult, TVariables>
    ) => request<TResult, TVariables>({ ...params, isMutation: true }),
  };
}

export const graphql = createGraphqlClient();
