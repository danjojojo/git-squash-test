import { gql } from "graphql-tag";
import * as TEXT from "@/lib/graphql/fragments/textFragments";
import * as GLOBAL from "@/lib/graphql/fragments/globalFragments";
import * as COLLECTION from "@/lib/graphql/fragments/collectionFragments";

export const GLOBAL_QUERY = gql`
  query Global($status: PublicationStatus) {
    socials: social(status: $status) {
      ...SocialFragment
    }

    contactInfo(status: $status) {
      ...ContactInfoCollectionFragment
    }

    siteSettings: siteSetting(status: $status) {
      ...SiteSettingsFragment
    }

    mapInfo: map(status: $status) {
      ...MapCollectionFragment
    }

    mapDomesticServices: services(
      status: $status
      filters: { offeredAtDomesticLocations: { documentId: { notNull: true } } }
      sort: ["title:ASC"]
    ) {
      ...MapServicesFragment
    }

    cookieConsent(status: $status) {
      ...CookieConsentFragment
    }
  }
  ${COLLECTION.SOCIAL_FRAGMENT}
  ${COLLECTION.CONTACT_INFO_FRAGMENT}
  ${COLLECTION.SITE_SETTINGS_FRAGMENT}
  ${COLLECTION.MAP_FRAGMENT}
  ${COLLECTION.MAP_SERVICES_FRAGMENT}
  ${COLLECTION.COOKIE_CONSENT_FRAGMENT}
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
