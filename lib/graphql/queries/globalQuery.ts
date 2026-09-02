import { gql } from "graphql-tag";
import * as COLLECTION from "@/lib/graphql/fragments/collectionFragments";
import * as GLOBAL from "@/lib/graphql/fragments/globalFragments";
import * as TEXT from "@/lib/graphql/fragments/textFragments";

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

export const MAP_QUERY = gql`
  query Map($status: PublicationStatus) {
    mapInfo: map(status: $status) {
      mapGuide {
        domesticMapGuide
        internationalMapGuide
      }
      featuredServices {
        title
        subtitle
      }
      domesticLocations(pagination: { limit: 100 }) {
        ...MapDomesticLocationFragment
      }
      internationalLocations(pagination: { limit: 100 }) {
        ...MapInternationalLocationFragment
      }
    }

    mapDomesticServices: services(
      filters: { offeredAtDomesticLocations: { documentId: { notNull: true } } }
      sort: ["title:ASC"]
    ) {
      title
      slug
    }
  }
  ${COLLECTION.MAP_DOMESTIC_LOCATION_FRAGMENT}
  ${COLLECTION.MAP_INTERNATIONAL_LOCATION_FRAGMENT}
`;

export const COOKIE_CONSENT_QUERY = gql`
  query CookieConsent($status: PublicationStatus) {
    cookieConsent(status: $status) {
      title
      description
      privacyPolicyLink {
        ...PageFragment
      }
      termsAndConditionLink {
        ...PageFragment
      }
    }
  }
  ${COLLECTION.PAGE_FRAGMENT}
`;
