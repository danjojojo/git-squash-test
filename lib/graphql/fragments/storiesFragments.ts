import { gql } from "graphql-tag";
import { STORY_FRAGMENT } from "./collectionFragments";

export const FEATURED_STORY_FRAGMENT = gql`
  fragment FeaturedStoryFragment on ComponentStoriesFeaturedStory {
    story {
      ...StoryFragment
    }
    newTab
  }
  ${STORY_FRAGMENT}
`;

export const STORIES_LISTING_FRAGMENT = gql`
  fragment StoriesListingFragment on ComponentStoriesStoriesListing {
    __typename
    featuredStory {
      ...FeaturedStoryFragment
    }
    openLinkInNewTab
  }
  ${FEATURED_STORY_FRAGMENT}
`;

export const MORE_STORIES_FRAGMENT = gql`
  fragment MoreStoriesFragment on ComponentStoriesMoreStories {
    __typename
    pullType
    stories(pagination: { limit: 3 }) {
      ...StoryFragment
    }
    openLinkInNewTab
  }
  ${STORY_FRAGMENT}
`;
