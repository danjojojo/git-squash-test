import { gql } from "graphql-tag";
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
    headerMegaMenu {
      hasDropdownMenu
      content
    }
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
    content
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
