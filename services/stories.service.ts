import { cache } from "react";
import { graphql } from "@/lib/graphql/client";
import {
  STORIES_CATEGORIES_QUERY,
  STORIES_LISTING_QUERY,
  STORIES_TYPES_QUERY,
  STORY_QUERY,
} from "@/lib/graphql/queries/storiesQuery";
import {
  StoriesCategoriesQuery,
  StoriesListingQuery,
  StoriesTypesQuery,
  StoryQuery,
} from "@/lib/graphql/generated/graphql";

export const getStoriesListing = cache(
  async (
    category: string | null,
    type: string | null,
    exclude?: string | null,
    limit?: number | null
  ) => {
    const data = await graphql.fetch<StoriesListingQuery>({
      query: STORIES_LISTING_QUERY,
      variables: {
        category: category ?? undefined,
        type: type ?? undefined,
        exclude: exclude ?? undefined,
        limit: limit ?? undefined,
      },
      next: {
        revalidate: 3600,
        tags: ["stories"],
      },
    });
    return data.stories;
  }
);

export const getStoriesTypes = cache(async () => {
  const data = await graphql.fetch<StoriesTypesQuery>({
    query: STORIES_TYPES_QUERY,
    next: {
      revalidate: 3600,
      tags: ["stories-types"],
    },
  });
  return data.storiesTypes;
});

export const getStoriesCategories = cache(async () => {
  const data = await graphql.fetch<StoriesCategoriesQuery>({
    query: STORIES_CATEGORIES_QUERY,
    next: {
      revalidate: 3600,
      tags: ["stories-categories"],
    },
  });
  return data.storiesCategories;
});

export const getStoryBySlug = cache(async (slug: string) => {
  const data = await graphql.fetch<StoryQuery>({
    query: STORY_QUERY,
    variables: { slug },
    next: {
      revalidate: 3600,
      tags: ["stories"],
    },
  });
  return data.stories[0];
});
