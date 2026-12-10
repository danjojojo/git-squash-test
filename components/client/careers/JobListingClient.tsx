"use client";

import { cn } from "@/lib/utils";
import { JobCard } from "./JobCard";
import { CTA } from "@/components/shared/CTA";
import { JobCategories } from "./JobCategories";
import { View } from "@/components/layout/View";
import { useGlobal } from "@/contexts/global.context";
import { useJobListing } from "@/hooks/useJobListing";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { Overline } from "@/components/shared/Overline";
import { VerticalLine } from "@/lib/lines/vertical-line-util";
import { JobCardSkeleton } from "@/components/skeletons/JobCardSkeleton";
import type { JobListingClientProps } from "@/types/careers/job-listing.types";

export function JobListingClient({
  initialJobs,
  categories,
  limit,
  text,
  config = {
    type: "main-listing",
  },
}: JobListingClientProps) {
  const {
    selectedCategory,
    isInitialLoading,
    isFetchingMore,
    jobs,
    hasMore,
    hasLoadError,
    hasLoadMoreError,
    handleLoadMore,
    handleRetry,
    listingMessage,
    handleCategorySelect,
  } = useJobListing({ limit, initialJobs, config });
  const { siteSettings } = useGlobal();
  const jobPostingsRoute = siteSettings?.jobPostingsRoute?.slug;
  const asMainListing = config.type === "main-listing";

  return (
    <section
      className={cn(
        asMainListing ? "bg-light-blue" : "bg-ayala-blue",
        "relative"
      )}
    >
      <View className="relative z-3 mx-auto">
        <VerticalLine
          className={cn(asMainListing ? "border-dark-blue" : "border-ac-white")}
        />
        <div className="relative z-3 mx-auto ml-0 flex max-w-[1080px] flex-col gap-12 py-10 lg:ml-10 lg:py-20 xl:ml-auto">
          <GSAPFade
            flow="fade-to-top"
            className="flex flex-col gap-6 px-4 lg:px-10"
            stagger={0.2}
          >
            {text?.overline && (
              <Overline
                text={text.overline}
                variant={asMainListing ? "dark" : "light"}
                className="fade-to-top"
              />
            )}
            {text?.title && (
              <h2
                className={cn(
                  asMainListing ? "text-deep-blue" : "text-ac-white",
                  "mobile-heading-xs lg:desktop-heading-xs fade-to-top"
                )}
              >
                {text.title}
              </h2>
            )}
          </GSAPFade>

          <div className="pl-4 lg:px-10">
            <JobCategories
              categories={categories}
              selectedCategory={selectedCategory}
              onSelect={handleCategorySelect}
              variant={asMainListing ? "dark" : "light"}
            />
          </div>

          <div className="flex flex-col gap-10 px-4 lg:px-10">
            <div className="flex w-full flex-col">
              <GSAPFade
                key={selectedCategory}
                flow="fade-to-top"
                stagger={0.1}
                delay={0.2}
              >
                {jobs?.map((job) => (
                  <JobCard
                    key={job?.slug}
                    job={job}
                    href={`/${jobPostingsRoute}/${job?.slug}`}
                    className="fade-to-top"
                  />
                ))}
              </GSAPFade>
              {(isInitialLoading || isFetchingMore) && <JobCardSkeleton />}
              {listingMessage && (
                <div className="flex w-full flex-col">
                  <ListingMessage
                    textColor={asMainListing ? "dark" : "white"}
                    message={listingMessage}
                  />
                  {hasLoadError && (
                    <CTA
                      label="Retry"
                      onClick={handleRetry}
                      disabled={isInitialLoading}
                      variant="secondary"
                      className={cn(
                        "fade-to-top flex w-full items-center justify-center bg-transparent lg:w-fit",
                        !asMainListing &&
                          "border-ac-white text-ac-white hover:bg-dark-blue/50"
                      )}
                    />
                  )}
                </div>
              )}
            </div>

            {((config?.type === "main-listing" && hasMore) ||
              config?.type === "more-listing") && (
              <GSAPFade
                flow="fade-to-top"
                stagger={0.2}
                delay={0.2}
                className="flex w-full flex-col"
              >
                {config?.type === "main-listing" && hasMore && (
                  <CTA
                    label={
                      isFetchingMore
                        ? "Loading..."
                        : hasLoadMoreError
                          ? "Retry"
                          : "Load More Job Postings"
                    }
                    onClick={handleLoadMore}
                    disabled={isFetchingMore}
                    variant="secondary"
                    className="fade-to-top flex w-full items-center justify-center bg-transparent lg:w-fit"
                  />
                )}

                {config?.type === "more-listing" && (
                  <CTA
                    as="link"
                    label="View All Openings"
                    href={`/${jobPostingsRoute}`}
                    variant="secondary"
                    className="border-ac-white text-ac-white hover:bg-dark-blue/50 fade-to-top flex w-full items-center justify-center bg-transparent lg:w-fit"
                  />
                )}
              </GSAPFade>
            )}
          </div>
        </div>
      </View>
    </section>
  );
}

function ListingMessage({
  textColor,
  message,
}: {
  textColor: "white" | "dark";
  message: string;
}) {
  return (
    <p
      role="alert"
      className={cn(
        textColor === "dark" ? "text-charcoal-gray" : "text-ac-white",
        "universal-body-s flex items-center justify-center py-12"
      )}
    >
      {message}
    </p>
  );
}
