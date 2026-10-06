import { cache } from "react";
import { graphql } from "@/lib/graphql/client";
import {
  STORIES_CATEGORIES_QUERY,
  STORIES_LISTING_QUERY,
  STORIES_TYPES_QUERY,
  STORY_QUERY,
} from "@/lib/graphql/queries/storiesQuery";
import type {
  StoriesCategoriesQuery,
  StoriesListingQuery,
  StoriesTypesQuery,
  StoryQuery,
} from "@/lib/graphql/generated/graphql";
import type {
  StoriesPage,
  StoryListingQueryParams,
} from "@/types/stories/stories-listing.types";

export const getStoriesListing = cache(
  async ({
    category,
    type,
    exclude,
    limit,
    start,
  }: StoryListingQueryParams): Promise<StoriesPage> => {
    const data = await graphql.fetch<StoriesListingQuery>({
      query: STORIES_LISTING_QUERY,
      variables: {
        category: category ?? undefined,
        type: type ?? undefined,
        exclude: exclude ?? undefined,
        limit: limit ?? undefined,
        start: start ?? undefined,
      },
      next: {
        revalidate: 3600,
        tags: ["stories"],
      },
    });
    return {
      stories: data.stories_connection?.nodes ?? [],
      total: data.stories_connection?.pageInfo.total ?? 0,
    };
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
