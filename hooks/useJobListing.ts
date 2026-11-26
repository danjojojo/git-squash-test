"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchJobPostings } from "@/app/actions/careers.action";
import { ALL_JOBS } from "@/lib/constants/job-listing.constants";
import type { UseJobListingProps } from "@/types/careers/job-listing.types";
import type { JobItem } from "@/types/careers/job-card.types";

export function useJobListing({
  initialJobs,
  limit,
  config,
}: UseJobListingProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(ALL_JOBS);
  const [visibleCount, setVisibleCount] = useState<number>(limit);

  const { data: jobs, isFetching: isFetchingJobs } = useQuery({
    queryKey: ["jobPostings", selectedCategory, config?.excludeSlug || null],
    queryFn: () =>
      fetchJobPostings(
        selectedCategory === ALL_JOBS ? null : selectedCategory,
        config?.excludeSlug ? config.excludeSlug : null,
      ),
    initialData:
      selectedCategory === ALL_JOBS && !config?.excludeSlug
        ? initialJobs
        : undefined,
    // staleTime: 60 * 1000,
  });

  const resetKey = `${selectedCategory}:${limit}`;
  const [prevResetKey, setPrevResetKey] = useState(resetKey);
  if (resetKey !== prevResetKey) {
    setPrevResetKey(resetKey);
    setVisibleCount(limit);
  }

  const visibleJobs = jobs?.slice(0, visibleCount).filter(Boolean) as JobItem[];
  const hasMore = jobs?.length ? visibleCount < jobs.length : false;

  function handleCategorySelect(category: string) {
    setSelectedCategory(category);
  }

  function handleLoadMore() {
    setVisibleCount((prev) => prev + limit);
  }

  return {
    selectedCategory,
    setSelectedCategory,
    visibleCount,
    setVisibleCount,
    jobs,
    isFetchingJobs,
    visibleJobs,
    hasMore,
    handleCategorySelect,
    handleLoadMore,
  };
}
