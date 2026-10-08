import { gql } from "graphql-tag";
import * as GLOBAL from "./globalFragments";

export const ARTICLE_TITLE_PARAGRAPH_IMAGE_FRAGMENT = gql`
  fragment ArticleTitleParagraphImageFragment on ComponentArticleArticleTitleParagraphImage {
    __typename
    title
    paragraph
    image {
      ...MediaFragment
    }
    articleTitleParagraphImageAlignment: alignment
  }
  ${GLOBAL.MEDIA_FRAGMENT}
`;

export const ARTICLE_CONTENT_FRAGMENT = gql`
  fragment ArticleContentFragment on ComponentArticleArticleContent {
    __typename
    content
  }
`;

export const ARTICLE_QUOTE_FRAGMENT = gql`
  fragment ArticleQuoteFragment on ComponentArticleArticleQuote {
    __typename
    quote
    quoteText: text
    source
  }
`;

export const ARTICLE_VIDEO_FRAGMENT = gql`
  fragment ArticleVideoFragment on ComponentArticleArticleVideo {
    __typename
    video {
      ...MediaFragment
    }
    caption
  }
  ${GLOBAL.MEDIA_FRAGMENT}
`;
