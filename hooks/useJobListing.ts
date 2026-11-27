"use client";

import { useState } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchJobPostings } from "@/app/actions/careers.action";
import { ALL_JOBS } from "@/lib/constants/job-listing.constants";
import type { UseJobListingProps } from "@/types/careers/job-listing.types";

export function useJobListing({
  limit,
  initialJobs,
  config,
}: UseJobListingProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(ALL_JOBS);

  async function getJobs({ pageParam = 0 }) {
    try {
      return await fetchJobPostings({
        categoryName: selectedCategory === ALL_JOBS ? null : selectedCategory,
        exclude: config?.excludeSlug ?? null,
        limit,
        start: pageParam,
      });
    } catch (error) {
      console.error("Fetching job postings failed", error);
      throw new Error("Fetching job postings failed!");
    }
  }

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isPending,
    isFetchingNextPage,
    isLoadingError,
    isFetchNextPageError,
    refetch,
  } = useInfiniteQuery({
    queryKey: [
      "jobPostings",
      selectedCategory,
      limit,
      config?.excludeSlug || null,
    ],
    initialPageParam: 0,
    queryFn: getJobs,
    getNextPageParam: (lastPage, allPages) => {
      const loaded = allPages.reduce((sum, p) => {
        const nodesLength = p?.nodes?.length ?? 0;
        return sum + nodesLength;
      }, 0);
      return lastPage?.pageInfo?.total
        ? loaded < lastPage?.pageInfo.total
          ? loaded
          : undefined
        : undefined;
    },
    initialData:
      selectedCategory === ALL_JOBS && !config?.excludeSlug && initialJobs
        ? { pages: [initialJobs], pageParams: [0] }
        : undefined,
    refetchOnWindowFocus: false,
  });

  function handleCategorySelect(category: string) {
    setSelectedCategory(category);
  }

  function handleLoadMore() {
    fetchNextPage();
  }

  const jobs = data?.pages.flatMap((p) => p?.nodes ?? []) ?? [];
  const isEmpty = !isPending && !isLoadingError && jobs.length === 0;

  const listingMessage = (() => {
    if (isLoadingError) {
      return "We couldn't load job postings. Please refresh and try again.";
    }

    if (isFetchNextPageError) {
      return "We couldn't load more job postings. Please try again.";
    }

    if (isEmpty) {
      return "No job listings found.";
    }

    return null;
  })();

  return {
    selectedCategory,
    setSelectedCategory,
    jobs,
    isInitialLoading: isPending,
    hasMore: hasNextPage,
    isFetchingMore: isFetchingNextPage,
    hasLoadError: isLoadingError,
    hasLoadMoreError: isFetchNextPageError,
    handleCategorySelect,
    handleLoadMore,
    handleRetry: refetch,
    listingMessage,
  };
}
