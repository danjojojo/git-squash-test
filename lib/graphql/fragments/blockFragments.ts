import { gql } from "graphql-tag";
import * as GLOBAL from "./globalFragments";
import * as TEXT from "./textFragments";
import * as CARD from "./cardFragments";

export const CUTOUT_TEXT_LIGHT_TRAIL_FRAGMENT = gql`
  fragment CutoutTextLightTrailFragment on ComponentBlockCutoutTextLightTrail {
    __typename
    id
    text {
      ...TitleSubtitleFragment
    }
    cutoutImage {
      ...MediaFragment
    }
    alignment
  }
  ${TEXT.TITLE_SUBTITLE_FRAGMENT}
  ${GLOBAL.MEDIA_FRAGMENT}
`;

export const GALLERY_MARQUEE_FRAGMENT = gql`
  fragment GalleryMarqueeFragment on ComponentBlockGalleryMarquee {
    __typename
    id
    gallery {
      id
      image {
        ...MediaFragment
      }
      title
      caption
    }
  }
  ${GLOBAL.MEDIA_FRAGMENT}
`;

export const IMAGE_TEXT_FRAGMENT = gql`
  fragment ImageTextFragment on ComponentBlockImageText {
    __typename
    id
    text {
      ...OptionalOverlineTitleSubtitleFragment
    }
    addCta
    cta {
      ...CTAFragment
    }
    imageAsBackground
    featuredImage {
      ...MediaFragment
    }
  }
  ${TEXT.OPTIONAL_OVERLINE_TITLE_SUBTITLE_FRAGMENT}
  ${GLOBAL.CTA_FRAGMENT}
  ${GLOBAL.MEDIA_FRAGMENT}
`;

export const IMAGE_TEXT_ITEMS_FRAGMENT = gql`
  fragment ImageTextItemsFragment on ComponentBlockImageTextItems {
    __typename
    id
    text {
      ...OverlineTitleFragment
    }
    featuredImage {
      ...MediaFragment
    }
    items {
      ...CardIconFragment
    }
  }
  ${TEXT.OVERLINE_TITLE_FRAGMENT}
  ${GLOBAL.MEDIA_FRAGMENT}
  ${CARD.CARD_ICON_FRAGMENT}
`;

export const STATISTICS_FRAGMENT = gql`
  fragment StatisticsFragment on ComponentBlockStatistics {
    __typename
    id
    stat {
      ...TitleSubtitleFragment
    }
    backgroundColor
  }
  ${TEXT.TITLE_SUBTITLE_FRAGMENT}
`;

export const VIDEO_TEXT_FRAGMENT = gql`
  fragment VideoTextFragment on ComponentBlockVideoText {
    __typename
    id
    video {
      ...MediaFragment
    }
    text {
      ...TitleSubtitleFragment
    }
  }
  ${GLOBAL.MEDIA_FRAGMENT}
  ${TEXT.TITLE_SUBTITLE_FRAGMENT}
`;
