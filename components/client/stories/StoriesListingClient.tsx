"use client";

import { StoryCard } from "./StoryCard";
import { useGlobal } from "@/contexts/global.context";
import { CaretDownIcon } from "@phosphor-icons/react";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { useStoriesListing } from "@/hooks/useStoriesListing";
import { DropdownFilter } from "@/components/ui/dropdown-filter";
import type { StoriesListingProps } from "@/types/stories/stories-listing.types";

export function StoriesListingClient({
  initialPage,
  featuredStorySlug,
  categoryOptions,
  typesOptions,
  openLinkInNewTab,
  isMobile,
}: StoriesListingProps) {
  const { siteSettings } = useGlobal();
  const storiesRoute = siteSettings?.storiesRoute?.slug ?? "stories";

  const {
    handleCategoryChange,
    handleTypeChange,
    handleLoadMore,
    handleRetry,
    selectedCategory,
    selectedType,
    visibleStories,
    hasMore,
    isLoading,
    isFetchingMore,
    hasLoadError,
    hasLoadMoreError,
  } = useStoriesListing({
    initialPage,
    featuredStorySlug,
    isMobile,
    categoryOptions,
    typesOptions,
  });

  return (
    <>
      {/* Filters */}
      <GSAPFade
        flow="fade-to-top"
        stagger={0.2}
        className="flex flex-col gap-4"
      >
        <h2 className="universal-overline text-dark-gray fade-to-top uppercase">
          Filters
        </h2>
        <div className="flex flex-col gap-3 lg:flex-row">
          {typesOptions.length > 0 && (
            <DropdownFilter
              label="Type"
              options={typesOptions}
              value={selectedType}
              onChange={handleTypeChange}
              placeholder="All"
              containerClassName="fade-to-top"
            />
          )}
          {categoryOptions.length > 0 && (
            <DropdownFilter
              label="Category"
              options={categoryOptions}
              value={selectedCategory}
              onChange={handleCategoryChange}
              placeholder="All"
              containerClassName="fade-to-top w-full"
            />
          )}
        </div>
      </GSAPFade>

      {/* Grid */}
      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <p className="text-dark-gray animate-pulse text-center">
            Loading stories...
          </p>
        </div>
      ) : hasLoadError ? (
        <div className="flex flex-col items-center justify-center gap-4 py-12">
          <p role="alert" className="text-dark-gray text-center">
            We couldn&apos;t load the stories. Please try again.
          </p>
          <button
            onClick={handleRetry}
            className="border-ayala-blue text-ayala-blue universal-button-l cursor-pointer rounded-full border px-6 py-3"
          >
            Retry
          </button>
        </div>
      ) : visibleStories.length > 0 ? (
        <GSAPFade
          key={`${selectedCategory}-${selectedType}`}
          flow="fade-to-top"
          stagger={0.2}
          className="grid grid-cols-1 gap-5 lg:grid-cols-3"
        >
          {visibleStories.map((story) => (
            <StoryCard
              key={story.slug}
              story={story}
              href={`/${storiesRoute}/${story.slug}`}
              openLinkInNewTab={openLinkInNewTab}
              className="fade-to-top"
            />
          ))}
        </GSAPFade>
      ) : (
        <div className="flex items-center justify-center py-12">
          <p className="text-dark-gray text-center">
            No stories available at the moment.
          </p>
        </div>
      )}

      {/* Load More */}
      {hasMore && !hasLoadError && (
        <div className="flex flex-col items-center gap-3">
          {hasLoadMoreError && (
            <p role="alert" className="text-dark-gray text-center">
              We couldn&apos;t load more stories. Please try again.
            </p>
          )}
          <button
            onClick={handleLoadMore}
            disabled={isFetchingMore}
            className="border-ayala-blue text-ayala-blue universal-button-l flex cursor-pointer items-center gap-2 rounded-full border px-6 py-3 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isFetchingMore
              ? "Loading..."
              : hasLoadMoreError
                ? "Retry"
                : "Load More Stories"}
            <CaretDownIcon className="size-5" />
          </button>
        </div>
      )}
    </>
  );
}
