"use client";

import { useState } from "react";
import {
  LISTING_MOBILE_LIMIT,
  LISTING_DESKTOP_LIMIT,
} from "@/lib/constants/stories.constants";
import type {
  Story,
  UseStoriesListingProps,
} from "@/types/stories/stories-listing.types";
import { useQuery } from "@tanstack/react-query";
import { fetchStoriesListing } from "@/app/actions/stories.action";

export function useStoriesListing({
  isMobile,
  initialStories,
  featuredStorySlug,
}: UseStoriesListingProps) {
  const limit = isMobile ? LISTING_MOBILE_LIMIT : LISTING_DESKTOP_LIMIT;

  const [selectedType, setSelectedType] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [visibleCount, setVisibleCount] = useState<number>(limit);

  const activeType = selectedType || null;
  const activeCategory = selectedCategory || null;

  const { data: stories = initialStories, isFetching } = useQuery({
    queryKey: ["stories", activeCategory, activeType],
    queryFn: () =>
      fetchStoriesListing(activeCategory, activeType, featuredStorySlug),
    initialData:
      activeCategory === null && activeType === null
        ? initialStories
        : undefined,
  });

  const visibleStories = stories
    .filter(Boolean)
    .slice(0, visibleCount) as Story[];
  const hasMore = visibleCount < stories.filter(Boolean).length;

  function handleTypeChange(value: string) {
    setSelectedType(value);
    setVisibleCount(limit);
  }

  function handleCategoryChange(value: string) {
    setSelectedCategory(value);
    setVisibleCount(limit);
  }

  function handleLoadMore() {
    setVisibleCount((prev) => prev + limit);
  }

  return {
    handleLoadMore,
    handleTypeChange,
    handleCategoryChange,
    visibleStories,
    hasMore,
    selectedCategory,
    selectedType,
    isFetching,
  };
}
