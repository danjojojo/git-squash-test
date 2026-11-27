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
  UseStoriesListingProps,
} from "@/types/stories/stories-listing.types";
import { resolveUrlParams } from "@/lib/url.util";
import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchStoriesListing } from "@/app/actions/stories.action";

function getValidParam(value: string | null, options: Filter[]) {
  return value && options.some((option) => option.value === value)
    ? value
    : "";
}

export function useStoriesListing({
  isMobile,
  initialPage,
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
    isLoadingError,
    isFetchNextPageError,
    hasNextPage,
    fetchNextPage,
    refetch,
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
    getNextPageParam: (lastPage, allPages) => {
      const loaded = allPages.reduce((count, page) => count + page.stories.length, 0);
      return loaded < lastPage.total ? loaded : undefined;
    },
    initialData:
      activeCategory === null && activeType === null
        ? { pages: [initialPage], pageParams: [0] }
        : undefined,  
  });

  const visibleStories = data?.pages.flatMap((page) => page.stories) ?? [];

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

  function handleRetry() {
    refetch();
  }

  return {
    handleLoadMore,
    handleRetry,
    handleTypeChange,
    handleCategoryChange,
    visibleStories,
    hasMore: hasNextPage,
    selectedCategory,
    selectedType,
    isLoading: isPending,
    isFetchingMore: isFetchingNextPage,
    hasLoadError: isLoadingError,
    hasLoadMoreError: isFetchNextPageError,
    isFetching,
  };
}
