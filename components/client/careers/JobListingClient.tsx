"use client";

import { useGlobal } from "@/contexts/global.context";
import { JobCategories } from "./JobCategories";
import { CTA } from "@/components/shared/CTA";
import { Overline } from "@/components/shared/Overline";
import { SecondaryHeroLine } from "@/lib/lines/secondary-hero-line.util";
import { cn } from "@/lib/utils";
import { JobCard } from "./JobCard";
import { useJobListing } from "@/hooks/useJobListing";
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
    isFetchingJobs,
    visibleJobs,
    hasMore,
    handleLoadMore,
    handleCategorySelect,
  } = useJobListing({ initialJobs, limit, config });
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
      <SecondaryHeroLine
        className={cn(asMainListing ? "border-dark-blue" : "border-ac-white")}
      />

      <div className="relative z-3 mx-auto flex max-w-[1080px] flex-col gap-12 py-10 lg:py-20">
        <div className="flex flex-col gap-6 px-4 lg:px-10">
          {text?.overline && (
            <Overline
              text={text.overline}
              variant={asMainListing ? "dark" : "light"}
            />
          )}
          {text?.title && (
            <h2
              className={cn(
                asMainListing ? "text-deep-blue" : "text-ac-white",
                "mobile-heading-xs lg:desktop-heading-xs"
              )}
            >
              {text.title}
            </h2>
          )}
        </div>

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
            {isFetchingJobs ? (
              <div className="universal-body-s text-charcoal-gray flex items-center justify-center py-12">
                Loading...
              </div>
            ) : visibleJobs.length === 0 ? (
              <div className="universal-body-s text-charcoal-gray flex items-center justify-center py-12">
                No job listings found.
              </div>
            ) : (
              visibleJobs.map((job) => (
                <JobCard
                  key={job.slug}
                  job={job}
                  href={`/${jobPostingsRoute}/${job.slug}`}
                />
              ))
            )}
          </div>

          {config?.type === "main-listing" && hasMore && !isFetchingJobs && (
            <CTA
              label="Load More Job Listings"
              onClick={handleLoadMore}
              variant="secondary"
              className="flex w-full items-center justify-center bg-transparent lg:w-fit"
            />
          )}

          {config?.type === "more-listing" && (
            <CTA
              as="link"
              label="View All Openings"
              href={`/${jobPostingsRoute}`}
              variant="secondary"
              className="border-ac-white text-ac-white hover:bg-dark-blue/50 flex w-full items-center justify-center bg-transparent lg:w-fit"
            />
          )}
        </div>
      </div>
    </section>
  );
}
