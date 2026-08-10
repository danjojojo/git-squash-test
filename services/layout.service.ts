import { cache } from "react";
import { graphql } from "@/lib/graphql/client";
import { getSocials } from "./global.service";
import * as T from "@/lib/graphql/generated/graphql";
import * as Q from "@/lib/graphql/queries/layoutQuery";

export const getHeader = cache(async () => {
  const [headerData, servicesData, industriesData] = await Promise.all([
    graphql.fetch<T.HeaderQuery>({
      query: Q.HEADER_QUERY,
      next: {
        revalidate: 3600,
        tags: ["header"],
      },
    }),
    graphql.fetch<T.ServicesTabsQuery>({
      query: Q.SERVICES_TABS_QUERY,
      next: {
        revalidate: 3600,
        tags: ["services"],
      },
    }),
    graphql.fetch<T.IndustriesTabsQuery>({
      query: Q.INDUSTRIES_TABS_QUERY,
      next: {
        revalidate: 3600,
        tags: ["industries"],
      },
    }),
  ]);

  return {
    header: headerData.header,
    services: servicesData.services,
    industries: industriesData.industries,
  };
});

export const getFooter = cache(async () => {
  const [footerData, socialData] = await Promise.all([
    graphql.fetch<T.FooterQuery>({
      query: Q.FOOTER_QUERY,
      next: {
        revalidate: 3600,
        tags: ["footer"],
      },
    }),
    getSocials(),
  ]);

  return {
    footer: footerData.footer,
    socials: socialData,
  };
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
