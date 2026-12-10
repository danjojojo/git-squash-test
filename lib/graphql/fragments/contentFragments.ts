import { gql } from "graphql-tag";
import * as TEXT from "./textFragments";
import * as GLOBAL from "./globalFragments";
import * as COLLECTION from "./collectionFragments";

export const CONTACT_INFO_FRAGMENT = gql`
  fragment ContactInfoFragment on ComponentContentContactInfo {
    __typename
    id
    text {
      ...OverlineTitleFragment
    }
  }
  ${TEXT.OVERLINE_TITLE_FRAGMENT}
`;

export const CONTACT_US_FORM_FRAGMENT = gql`
  fragment ContactUsFormFragment on ComponentContentContactUsForm {
    __typename
    id
    text {
      ...TitleSubtitleFragment
    }
    ctaLabel
    privacyPolicyLink {
      ...LinkFragment
    }
    termsAndConditionLink {
      ...LinkFragment
    }
  }
  ${TEXT.TITLE_SUBTITLE_FRAGMENT}
  ${GLOBAL.LINK_FRAGMENT}
`;

export const GALLERY_FRAGMENT = gql`
  fragment GalleryFragment on ComponentContentGallery {
    __typename
    id
    image {
      ...MediaFragment
    }
    title
    caption
  }
  ${GLOBAL.MEDIA_FRAGMENT}
`;

export const QUICK_LINK = gql`
  fragment QuickLinkFragment on ComponentContentQuickLink {
    __typename
    id
    title
    page {
      ...PageFragment
    }
  }
  ${COLLECTION.PAGE_FRAGMENT}
`;

export const IMAGE_SLIDE_FRAGMENT = gql`
  fragment ImageSlideFragment on ComponentContentImageSlide {
    __typename
    id
    image {
      ...MediaFragment
    }
    title
    caption
    imageFit
  }
  ${GLOBAL.MEDIA_FRAGMENT}
`