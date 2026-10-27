import { gql } from "graphql-tag";

export const OPTIONAL_OVERLINE_TITLE_SUBTITLE_FRAGMENT = gql`
  fragment OptionalOverlineTitleSubtitleFragment on ComponentTextOptionalOverlineTitleSubtitle {
    addOverline
    overline
    title
    subtitle
  }
`;

export const OVERLINE_TITLE_FRAGMENT = gql`
  fragment OverlineTitleFragment on ComponentTextOverlineTitle {
    overline
    title
  }
`;

export const OVERLINE_TITLE_SUBTITLE_FRAGMENT = gql`
  fragment OverlineTitleSubtitleFragment on ComponentTextOverlineTitleSubtitle {
    overline
    title
    subtitle
  }
`;

export const TITLE_SUBTITLE_FRAGMENT = gql`
  fragment TitleSubtitleFragment on ComponentTextTitleSubtitle {
    title
    subtitle
  }
`;

export const TITLE_SUBTITLE_TAGLINE_FRAGMENT = gql`
  fragment TitleSubtitleTaglineFragment on ComponentTextTitleSubtitleTagline {
    title
    subtitle
    tagline
  }
`;

export const NUMBER_FRAGMENT = gql`
  fragment NumberFragment on ComponentTextNumber {
    prefix
    number
    suffix
  }
`;

export const NUMBER_CAPTION_FRAGMENT = gql`
  fragment NumberCaptionFragment on ComponentTextNumberCaption {
    value {
      ...NumberFragment
    }
    caption
  }
  ${NUMBER_FRAGMENT}
`;

export const TITLE_WYSIWYG_FRAGMENT = gql`
  fragment TitleWysiwygFragment on ComponentTextTitleWysiwyg {
    title
    wysiwyg
  }
`;
