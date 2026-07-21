import { gql } from "graphql-tag";
import * as GLOBAL from "./globalFragments";
import * as TEXT from "./textFragments";

export const CARD_FRAGMENT = gql`
  fragment CardFragment on ComponentCardCard {
    __typename
    id
    text {
      ...OptionalOverlineTitleSubtitleFragment
    }
    cta {
      ...CTAFragment
    }
  }
  ${TEXT.OPTIONAL_OVERLINE_TITLE_SUBTITLE_FRAGMENT}
  ${GLOBAL.CTA_FRAGMENT}
`;

export const CARD_ICON_FRAGMENT = gql`
  fragment CardIconFragment on ComponentCardCardIcon {
    __typename
    id
    text {
      ...TitleSubtitleFragment
    }
    icon
  }
  ${TEXT.TITLE_SUBTITLE_FRAGMENT}
`;

export const CARD_IMAGE_FRAGMENT = gql`
  fragment CardImageFragment on ComponentCardCardImage {
    __typename
    id
    text {
      ...OverlineTitleSubtitleFragment
    }
    cta {
      ...CTAFragment
    }
    image {
      ...MediaFragment
    }
  }
  ${TEXT.OVERLINE_TITLE_SUBTITLE_FRAGMENT}
  ${GLOBAL.CTA_FRAGMENT}
  ${GLOBAL.MEDIA_FRAGMENT}
`;

export const FEATURED_REDIRECTION_FRAGMENT = gql`
  fragment FeaturedRedirectionFragment on ComponentCardFeaturedRedirection {
    __typename
    id
    variant
    type
    service {
      title
      slug
      excerpt
    }
    industry {
      title
      slug
      excerpt
    }
    ctaLabel
  }
  ${GLOBAL.MEDIA_FRAGMENT}
`;
