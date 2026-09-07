import { cache } from "react";
import { graphql } from "@/lib/graphql/client";
import * as T from "@/lib/graphql/generated/graphql";
import * as Q from "@/lib/graphql/queries/layoutQuery";

export const getHeader = cache(async () => {
  const data = await graphql.fetch<T.HeaderQuery>({
    query: Q.HEADER_QUERY,
    next: {
      revalidate: 3600,
      tags: ["header"],
    },
  });

  return data.header;
});

export const getFooter = cache(async () => {
  const data = await graphql.fetch<T.FooterQuery>({
    query: Q.FOOTER_QUERY,
    next: {
      revalidate: 3600,
      tags: ["footer"],
    },
  });

  return data.footer;
});

export const getNotFoundPage = cache(async () => {
  const data = await graphql.fetch<T.NotFoundPageQuery>({
    query: Q.NOT_FOUND_PAGE_QUERY,
    next: {
      revalidate: 3600,
      tags: ["not-found-page"],
    },
  });
  return data.notFoundPage;
});
