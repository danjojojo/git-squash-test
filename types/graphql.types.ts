import type { TypedDocumentNode } from "@graphql-typed-document-node/core";
import type { DocumentNode } from "graphql";

export type Variables = Record<string, unknown>;

export type GraphqlDocument<TResult = unknown, TVariables = Variables> =
  string | DocumentNode | TypedDocumentNode<TResult, TVariables>;

export interface GraphqlParams<TResult = unknown, TVariables = Variables> {
  query: GraphqlDocument<TResult, TVariables>;
  variables?: TVariables;
  next?: RequestInit["next"];
}

export interface GraphqlOptions<
  TResult = unknown,
  TVariables = Variables,
> extends GraphqlParams<TResult, TVariables> {
  isMutation?: boolean;
}

export type GraphqlRequest = <TResult = unknown, TVariables = Variables>({
  query,
  variables,
  isMutation,
  next,
}: GraphqlOptions<TResult, TVariables>) => Promise<TResult>;

export type HeadersInit = {
  "Content-Type": string;
  Authorization: string;
};
