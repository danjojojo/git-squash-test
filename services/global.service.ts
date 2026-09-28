import { cache } from "react";
import { graphql } from "@/lib/graphql/client";
import * as T from "@/lib/graphql/generated/graphql";
import * as Q from "@/lib/graphql/queries/globalQuery";

export const getGlobalData = cache(async () => {
  const data = await graphql.fetch<T.GlobalQuery>({
    query: Q.GLOBAL_QUERY,
    next: {
      revalidate: 3600,
      tags: [
        "map",
        "socials",
        "contact-info",
        "site-settings",
        "cookie-consent",
      ],
    },
  });
  return data;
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

export const getMap = cache(async () => {
  return await graphql.fetch<T.MapQuery>({
    query: Q.MAP_QUERY,
    next: {
      revalidate: 3600,
      tags: ["map"],
    },
  });
});

export const getCookieConsent = cache(async () => {
  const data = await graphql.fetch<T.CookieConsentQuery>({
    query: Q.COOKIE_CONSENT_QUERY,
    next: {
      revalidate: 3600,
      tags: ["cookie-consent"],
    },
  });
  return data.cookieConsent;
});
