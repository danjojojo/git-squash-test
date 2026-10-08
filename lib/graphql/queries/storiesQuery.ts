import { gql } from "graphql-tag";
import { MEDIA_FRAGMENT, SEO_FRAGMENT } from "@/lib/graphql/fragments/globalFragments";
import { MORE_STORIES_FRAGMENT } from "../fragments/storiesFragments";
import * as ARTICLE from "@/lib/graphql/fragments/articleFragments";
import { MAP_FRAGMENT } from "../fragments/sectionFragments";

export const STORIES_LISTING_QUERY = gql`
  query StoriesListing(
    $status: PublicationStatus
    $exclude: String
    $type: String
    $category: String
    $limit: Int
    $start: Int
  ) {
    stories_connection(
      status: $status
      filters: {
        not: { slug: { eqi: $exclude } }
        category: { name: { eqi: $category } }
        type: { name: { eqi: $type } }
      }
      pagination: { limit: $limit, start: $start }
      sort: ["updatedAt:DESC", "slug:ASC"]
    ) {
      nodes {
        title
        slug
        featuredImage {
          ...MediaFragment
        }
        category {
          name
        }
      }
      pageInfo {
        total
      }
    }
  }
  ${MEDIA_FRAGMENT}
`;

export const STORIES_CATEGORIES_QUERY = gql`
  query StoriesCategories($status: PublicationStatus) {
    storiesCategories(status: $status) {
      name
    }
  }
`;

export const STORIES_TYPES_QUERY = gql`
  query StoriesTypes($status: PublicationStatus) {
    storiesTypes(status: $status) {
      name
    }
  }
`;

export const STORY_QUERY = gql`
  query Story($status: PublicationStatus, $slug: String) {
    stories(filters: { slug: { eqi: $slug } }, status: $status) {
      __typename
      title
      slug
      excerpt
      featuredImage {
        ...MediaFragment
      }
      publishedDate
      category {
        name
      }
      type {
        name
      }
      content {
        ... on ComponentArticleArticleTitleParagraphImage {
          ...ArticleTitleParagraphImageFragment
        }
        ... on ComponentArticleArticleContent {
          ...ArticleContentFragment
        }
        ... on ComponentArticleArticleQuote {
          ...ArticleQuoteFragment
        }
        ... on ComponentArticleArticleVideo {
          ...ArticleVideoFragment
        }
        ... on ComponentStoriesMoreStories {
          ...MoreStoriesFragment
        }
        ... on ComponentSectionMap {
          ...MapFragment
        }
      }
      seoFields {
        ...SEOFragment
      }
    }
  }
  ${MEDIA_FRAGMENT}
  ${ARTICLE.ARTICLE_TITLE_PARAGRAPH_IMAGE_FRAGMENT}
  ${ARTICLE.ARTICLE_CONTENT_FRAGMENT}
  ${ARTICLE.ARTICLE_QUOTE_FRAGMENT}
  ${ARTICLE.ARTICLE_VIDEO_FRAGMENT}
  ${MORE_STORIES_FRAGMENT}
  ${MAP_FRAGMENT}
  ${SEO_FRAGMENT}
`;
