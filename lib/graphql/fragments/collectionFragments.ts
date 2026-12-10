import { gql } from "graphql-tag";
import { TITLE_SUBTITLE_FRAGMENT } from "./textFragments";
import { MEDIA_FRAGMENT } from "./globalFragments";

export const PAGE_FRAGMENT = gql`
  fragment PageFragment on Page {
    __typename
    title
    slug
  }
`;

export const PAGE_FOR_HEADER_FRAGMENT = gql`
  fragment PageForHeaderFragment on Page {
    title
    slug
  }
`;

export const SERVICE_FRAGMENT = gql`
  fragment ServiceFragment on Service {
    title
    slug
    excerpt
    featuredImage {
      ...MediaFragment
    }
  }
  ${MEDIA_FRAGMENT}
`;

export const INDUSTRY_FRAGMENT = gql`
  fragment IndustryFragment on Industry {
    title
    slug
    excerpt
    featuredImage {
      ...MediaFragment
    }
  }
  ${MEDIA_FRAGMENT}
`;

export const OFFICER_FRAGMENT = gql`
  fragment OfficerFragment on Officer {
    profilePicture {
      ...MediaFragment
    }
    name
    position
    dateAppointed
    details
  }
  ${MEDIA_FRAGMENT}
`;

export const STORY_FRAGMENT = gql`
  fragment StoryFragment on Story {
    title
    slug
    excerpt
    featuredImage {
      ...MediaFragment
    }
    category {
      name
    }
  }
  ${MEDIA_FRAGMENT}
`;

export const MAP_DOMESTIC_LOCATION_FRAGMENT = gql`
  fragment MapDomesticLocationFragment on MapDomesticLocation {
    location
    services(pagination: { limit: 100 }) {
      title
      slug
    }
  }
`;

export const MAP_INTERNATIONAL_LOCATION_FRAGMENT = gql`
  fragment MapInternationalLocationFragment on MapInternationalLocation {
    location
    services(pagination: { limit: 100 }) {
      title
      slug
    }
    hasInternationalAgents
  }
`;

export const SITE_SETTINGS_FRAGMENT = gql`
  fragment SiteSettingsFragment on SiteSetting {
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
  ${MEDIA_FRAGMENT}
  ${PAGE_FRAGMENT}
`;

export const SOCIAL_FRAGMENT = gql`
  fragment SocialFragment on Social {
    facebook
    instagram
    tiktok
    linkedIn
  }
`;

export const CONTACT_INFO_FRAGMENT = gql`
  fragment ContactInfoCollectionFragment on ContactInfo {
    info {
      ...TitleSubtitleFragment
    }
  }
  ${TITLE_SUBTITLE_FRAGMENT}
`;

export const MAP_FRAGMENT = gql`
  fragment MapCollectionFragment on Map {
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
  ${MAP_DOMESTIC_LOCATION_FRAGMENT}
  ${MAP_INTERNATIONAL_LOCATION_FRAGMENT}
`;

export const MAP_SERVICES_FRAGMENT = gql`
  fragment MapServicesFragment on Service {
    title
    slug
  }
`;

export const COOKIE_CONSENT_FRAGMENT = gql`
  fragment CookieConsentFragment on CookieConsent {
    title
    description
    privacyPolicyLink {
      ...PageFragment
    }
    termsAndConditionLink {
      ...PageFragment
    }
  }
  ${PAGE_FRAGMENT}
`;
