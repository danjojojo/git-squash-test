"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  LISTING_MOBILE_LIMIT,
  LISTING_DESKTOP_LIMIT,
  ALLOWED_PARAMS,
} from "@/lib/constants/stories.constants";
import type {
  Filter,
  Story,
  UseStoriesListingProps,
} from "@/types/stories/stories-listing.types";
import { resolveUrlParams } from "@/lib/url.util";
import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchStoriesListing } from "@/app/actions/stories.action";

export function useStoriesListing({
  isMobile,
  initialStories,
  featuredStorySlug,
  categoryOptions,
  typesOptions,
}: UseStoriesListingProps) {
  const limit = isMobile ? LISTING_MOBILE_LIMIT : LISTING_DESKTOP_LIMIT;
  const searchParams = useSearchParams();

  const [selectedType, setSelectedType] = useState<string>(() =>
    getValidParam(searchParams.get(ALLOWED_PARAMS.TYPE), typesOptions)
  );
  const [selectedCategory, setSelectedCategory] = useState<string>(() =>
    getValidParam(searchParams.get(ALLOWED_PARAMS.CATEGORY), categoryOptions)
  );

  const activeType = selectedType || null;
  const activeCategory = selectedCategory || null;

  const {
    data,
    isPending,
    isFetching,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = useInfiniteQuery({
    queryKey: ["stories", activeCategory, activeType, featuredStorySlug, limit],
    queryFn: ({ pageParam }) =>
      fetchStoriesListing(
        activeCategory,
        activeType,
        featuredStorySlug,
        limit,
        pageParam
      ),
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length < limit ? undefined : allPages.length * limit,
    initialData:
      activeCategory === null && activeType === null
        ? { pages: [initialStories], pageParams: [0] }
        : undefined,
  });

  const visibleStories = (data?.pages.flat() ?? []).filter(Boolean) as Story[];

  function getValidParam(value: string | null, options: Filter[]) {
    return value && options.some((option) => option.value === value)
      ? value
      : "";
  }

  function handleTypeChange(value: string) {
    setSelectedType(value);
    resolveUrlParams(ALLOWED_PARAMS.TYPE, value);
  }

  function handleCategoryChange(value: string) {
    setSelectedCategory(value);
    resolveUrlParams(ALLOWED_PARAMS.CATEGORY, value);
  }

  function handleLoadMore() {
    fetchNextPage();
  }

  return {
    handleLoadMore,
    handleTypeChange,
    handleCategoryChange,
    visibleStories,
    hasMore: hasNextPage,
    selectedCategory,
    selectedType,
    isLoading: isPending,
    isFetchingMore: isFetchingNextPage,
    isFetching,
  };
}
