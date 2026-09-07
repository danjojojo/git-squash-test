import { gql } from "graphql-tag";
import * as COLLECTION from "@/lib/graphql/fragments/collectionFragments";
import * as GLOBAL from "@/lib/graphql/fragments/globalFragments";
import * as TEXT from "@/lib/graphql/fragments/textFragments";
import * as HEADER from "@/lib/graphql/fragments/headerFragments";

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
      navigation {
        home {
          ...NavigationBaseFragment
        }
        aboutUs {
          ...NavigationBaseFragment
        }
        services {
          ...NavigationServicesFragment
        }
        industries {
          ...NavigationIndustriesFragment
        }
        stories {
          ...NavigationBaseFragment
        }
        careers {
          ...NavigationBaseFragment
        }
      }
    }
  }
  ${GLOBAL.MEDIA_FRAGMENT}
  ${GLOBAL.CTA_FRAGMENT}
  ${HEADER.NAVIGATION_BASE}
  ${HEADER.NAVIGATION_SERVICES}
  ${HEADER.NAVIGATION_INDUSTRIES}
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
      pages(pagination: { limit: 5 }) {
        ...PageFragment
      }
      servicesTitle
      services(pagination: { limit: 7 }) {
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
      whistleBlowerPolicyPage {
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
    services(status: $status, sort: ["title:ASC"], pagination: { limit: 100 }) {
      title
      slug
    }
  }
`;

export const INDUSTRIES_TABS_QUERY = gql`
  query IndustriesTabs($status: PublicationStatus) {
    industries(
      status: $status
      sort: ["title:ASC"]
      pagination: { limit: 100 }
    ) {
      title
      slug
    }
  }
`;
