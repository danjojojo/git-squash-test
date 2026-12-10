import { cache } from "react";
import { graphql } from "@/lib/graphql/client";
import { PAGE_QUERY, PAGES_QUERY } from "@/lib/graphql/queries/pageQuery";
import type { PageQuery, PagesQuery } from "@/lib/graphql/generated/graphql";

export const getLandingPage = cache(async (slug: string) => {
  const data = await graphql.fetch<PageQuery>({
    query: PAGE_QUERY,
    variables: {
      slug,
    },
    next: {
      revalidate: 3600,
      tags: ["pages"],
    },
  });
  return data.pages[0];
});

export const getLandingPages = cache(async () => {
  const data = await graphql.fetch<PagesQuery>({
    query: PAGES_QUERY,
    next: {
      revalidate: 3600,
      tags: ["pages"],
    },
  });
  return data.pages;
});
