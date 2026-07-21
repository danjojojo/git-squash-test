import { cache } from "react";
import { graphql } from "@/lib/graphql/client";
import * as T from "@/lib/graphql/generated/graphql";
import * as Q from "@/lib/graphql/queries/layoutQuery";

export const getHeader = cache(async () => {
  const [headerData, servicesData, industriesData] = await Promise.all([
    await graphql.fetch<T.HeaderQuery>({ query: Q.HEADER_QUERY }),
    await graphql.fetch<T.ServicesTabsQuery>({
      query: Q.SERVICES_TABS_QUERY,
    }),
    await graphql.fetch<T.IndustriesTabsQuery>({
      query: Q.INDUSTRIES_TABS_QUERY,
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
    graphql.fetch<T.FooterQuery>({ query: Q.FOOTER_QUERY }),
    getSocials(),
  ]);

  return {
    footer: footerData.footer,
    socials: socialData,
  };
});

export const getSocials = cache(async () => {
  const data = await graphql.fetch<T.SocialsQuery>({ query: Q.SOCIALS_QUERY });
  return data.social;
});

export const getNotFoundPage = cache(async () => {
  const data = await graphql.fetch<T.NotFoundPageQuery>({
    query: Q.NOT_FOUND_PAGE_QUERY,
  });
  return data.notFoundPage;
});

export const getContactInfo = cache(async () => {
  const data = await graphql.fetch<T.ContactInfoQuery>({
    query: Q.CONTACT_INFO_QUERY,
  });
  return data.contactInfo;
});

export const getSiteSettings = cache(async () => {
  const data = await graphql.fetch<T.SiteSettingsQuery>({
    query: Q.SITE_SETTINGS_QUERY,
  });
  return data.siteSetting;
});
