import { cache } from "react";
import { graphql } from "@/lib/graphql/client";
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

export const getSocials = cache(async () => {
  const data = await graphql.fetch<T.SocialsQuery>({
    query: Q.SOCIALS_QUERY,
    next: {
      revalidate: 3600,
      tags: ["socials"],
    },
  });
  return data.social;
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

export const getContactInfo = cache(async () => {
  const data = await graphql.fetch<T.ContactInfoQuery>({
    query: Q.CONTACT_INFO_QUERY,
    next: {
      revalidate: 3600,
      tags: ["contact-info"],
    },
  });
  return data.contactInfo;
});

export const getSiteSettings = cache(async () => {
  const data = await graphql.fetch<T.SiteSettingsQuery>({
    query: Q.SITE_SETTINGS_QUERY,
    next: {
      revalidate: 3600,
      tags: ["site-settings"],
    },
  });
  return data.siteSetting;
});
