import { gql } from "graphql-tag";
import * as TEXT from "./textFragments";
import * as CONTENT from "./contentFragments";
import * as GLOBAL from "./globalFragments";
import * as CARD from "./cardFragments";

export const CONTACT_US_FRAGMENT = gql`
  fragment ContactUsFragment on ComponentSectionContactUs {
    __typename
    id
    contactInfo {
      ...ContactInfoFragment
    }
    contactUsForm {
      ...ContactUsFormFragment
    }
  }
  ${CONTENT.CONTACT_INFO_FRAGMENT}
  ${CONTENT.CONTACT_US_FORM_FRAGMENT}
`;

export const OFFICES_FRAGMENT = gql`
  fragment OfficesFragment on ComponentSectionOffices {
    __typename
    id
    text {
      ...OverlineTitleFragment
    }
    offices {
      type {
        name
      }
      title
      location
      contactNumber
    }
  }
  ${TEXT.OVERLINE_TITLE_FRAGMENT}
`;

export const REDIRECTION_FRAGMENT = gql`
  fragment RedirectionFragment on ComponentSectionRedirection {
    __typename
    id
    text {
      ...OverlineTitleSubtitleFragment
    }
    cta {
      ...CTAFragment
    }
    featuredImage {
      ...MediaFragment
    }  
    featuredRedirection {
      ...FeaturedRedirectionFragment
    }
  }
  ${TEXT.OVERLINE_TITLE_SUBTITLE_FRAGMENT}
  ${GLOBAL.CTA_FRAGMENT}
  ${GLOBAL.MEDIA_FRAGMENT}
  ${CARD.FEATURED_REDIRECTION_FRAGMENT}
`;
