import { cache } from "react";
import { graphql } from "@/lib/graphql/client";
import { PAGE_QUERY, PAGE_SEO_QUERY } from "@/lib/graphql/queries/pageQuery";
import { PageQuery, PageSeoQuery } from "@/lib/graphql/generated/graphql";

export const getLandingPage = cache(async (slug: string) => {
  const data = await graphql.fetch<PageQuery>({
    query: PAGE_QUERY,
    variables: {
      slug,
    },
  });
  return data.pages[0];
});

export const getLandingPageSEO = cache(async (slug: string) => {
  const data = await graphql.fetch<PageSeoQuery>({
    query: PAGE_SEO_QUERY,
    variables: {
      slug,
    },
  });
  return data.pages[0];
});
