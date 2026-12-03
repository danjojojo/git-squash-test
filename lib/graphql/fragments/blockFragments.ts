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
  }
  ${TEXT.TITLE_SUBTITLE_FRAGMENT}
  ${GLOBAL.MEDIA_FRAGMENT}
`;

export const GALLERY_MARQUEE_FRAGMENT = gql`
  fragment GalleryMarqueeFragment on ComponentBlockGalleryMarquee {
    __typename
    id
    text {
      ...OverlineTitleFragment
    }
    gallery {
      id
      image {
        ...MediaFragment
      }
      title
      caption
    }
  }
  ${TEXT.OVERLINE_TITLE_FRAGMENT}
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
    backgroundVariant
    imageTextAlignment: alignment
    imageFit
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
    statistics {
      ...NumberCaptionFragment
    }
  }
  ${TEXT.NUMBER_CAPTION_FRAGMENT}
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

export const FIXED_IMAGE_TEXT_FRAGMENT = gql`
  fragment FixedImageTextFragment on ComponentBlockFixedImageText {
    text {
      ...OverlineTitleSubtitleFragment
    }
    cta {
      ...CTAFragment
    }
    featuredImage {
      ...MediaFragment
    }
  }
  ${TEXT.OVERLINE_TITLE_SUBTITLE_FRAGMENT}
  ${GLOBAL.CTA_FRAGMENT}
  ${GLOBAL.MEDIA_FRAGMENT}
`;
