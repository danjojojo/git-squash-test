import { gql } from "graphql-tag";
import * as COLLECTION from "@/lib/graphql/fragments/collectionFragments";
import * as GLOBAL from "@/lib/graphql/fragments/globalFragments";
import * as TEXT from "@/lib/graphql/fragments/textFragments";

export const HEADER_QUERY = gql`
  query Header($status: PublicationStatus) {
    header(status: $status) {
      logoColored {
        ...MediaFragment
      }
      logoLight {
        ...MediaFragment
      }
      cta {
        ...CTAFragment
      }
      pages {
        ...PageForHeaderFragment
      }
    }
  }
  ${GLOBAL.MEDIA_FRAGMENT}
  ${GLOBAL.CTA_FRAGMENT}
  ${COLLECTION.PAGE_FOR_HEADER_FRAGMENT}
`;

export const FOOTER_QUERY = gql`
  query Footer($status: PublicationStatus) {
    footer(status: $status) {
      text {
        ...OverlineTitleFragment
      }
      cta {
        ...CTAFragment
      }
      pagesTitle
      pages {
        ...PageFragment
      }
      servicesTitle
      services {
        ...ServiceFragment
      }
      logo {
        ...MediaFragment
      }
      copyright
      privacyPolicyPage {
        ...PageFragment
      }
      termsOfServicePage {
        ...PageFragment
      }
      cookieSettingsPage {
        ...PageFragment
      }
    }
  }
  ${TEXT.OVERLINE_TITLE_FRAGMENT}
  ${GLOBAL.CTA_FRAGMENT}
  ${GLOBAL.MEDIA_FRAGMENT}
  ${COLLECTION.PAGE_FRAGMENT}
  ${COLLECTION.SERVICE_FRAGMENT}
`;

export const NOT_FOUND_PAGE_QUERY = gql`
  query NotFoundPage($status: PublicationStatus) {
    notFoundPage(status: $status) {
      header {
        ...OverlineTitleSubtitleFragment
      }
      cta {
        ...CTAFragment
      }
      quickLinks {
        text {
          ...OverlineTitleFragment
        }
        pages {
          title
          page {
            ...PageFragment
          }
        }
        featuredImage {
          ...MediaFragment
        }
      }
    }
  }
  ${TEXT.OVERLINE_TITLE_SUBTITLE_FRAGMENT}
  ${GLOBAL.CTA_FRAGMENT}
  ${TEXT.OVERLINE_TITLE_FRAGMENT}
  ${COLLECTION.PAGE_FRAGMENT}
  ${GLOBAL.MEDIA_FRAGMENT}
`;

export const SERVICES_TABS_QUERY = gql`
  query ServicesTabs($status: PublicationStatus) {
    services(status: $status, sort: ["title:ASC"]) {
      title
      slug
    }
  }
`;

export const INDUSTRIES_TABS_QUERY = gql`
  query IndustriesTabs($status: PublicationStatus) {
    industries(status: $status, sort: ["title:ASC"]) {
      title
      slug
    }
  }
`;

export const SOCIALS_QUERY = gql`
  query Socials($status: PublicationStatus) {
    social(status: $status) {
      facebook
      instagram
      tiktok
      linkedIn
    }
  }
`;

export const CONTACT_INFO_QUERY = gql`
  query ContactInfo($status: PublicationStatus) {
    contactInfo(status: $status) {
      info {
        ...TitleSubtitleFragment
      }
    }
  }
  ${TEXT.TITLE_SUBTITLE_FRAGMENT}
`;

export const SITE_SETTINGS_QUERY = gql`
  query SiteSettings($status: PublicationStatus) {
    siteSetting(status: $status) {
      homepage {
        ...PageFragment
      }
      favicon {
        ...MediaFragment
      }
      servicesRoute {
        ...PageFragment
      }
      industriesRoute {
        ...PageFragment
      }
      storiesRoute {
        ...PageFragment
      }
      jobPostingsRoute {
        ...PageFragment
      }
    }
  }
  ${GLOBAL.MEDIA_FRAGMENT}
  ${COLLECTION.PAGE_FRAGMENT}
`;
