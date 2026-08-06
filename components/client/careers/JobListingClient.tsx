"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { fetchJobPostings } from "@/app/actions/careers.action";
import { useSiteSettings } from "@/contexts/site-settings.context";
import { JobListingCategories } from "./JobListingCategories";
import { CTA } from "@/components/shared/CTA";
import { Overline } from "@/components/shared/Overline";
import type { JobPostingsQuery } from "@/lib/graphql/generated/graphql";
import { SecondaryHeroLine } from "@/lib/lines/secondary-hero-line.util";

const ALL_JOBS = "All Jobs";

type JobItem = NonNullable<JobPostingsQuery["jobPostings"][number]>;

type Props = {
  initialJobs: JobPostingsQuery["jobPostings"];
  categories: string[];
  limit: number;
  overline?: string;
  title?: string;
  variant: "dark" | "light";
};

function JobTag({
  label,
  variant,
}: {
  label: string;
  variant: "neutral" | "blue";
}) {
  return (
    <span
      className={`universal-body-s shrink-0 rounded-full px-2 py-1 whitespace-nowrap ${
        variant === "neutral"
          ? "text-charcoal-gray bg-[#dedede]"
          : "bg-light-blue text-ayala-blue"
      }`}
    >
      {label}
    </span>
  );
}

function JobCard({ job, href }: { job: JobItem; href: string }) {
  return (
    <div className="bg-ac-white border-b-light-gray/50 w-full border-b">
      <div className="flex flex-col gap-3 px-6 py-4 md:flex-row md:items-center md:gap-4">
        {/* Title + category */}
        <div className="flex min-w-0 flex-1 flex-col justify-between gap-1 lg:flex-row">
          <div>
            {job.category?.name && (
              <span className="universal-overline text-ayala-blue">
                {job.category.name}
              </span>
            )}
            <p className="mobile-label-s lg:desktop-label-s text-deep-blue">
              {job.title}
            </p>
          </div>
          {/* Meta info */}
          <div className="flex shrink-0 flex-col flex-wrap gap-2 md:flex-nowrap md:gap-x-4 md:gap-y-2 lg:flex-row lg:items-center">
            {job.location && (
              <span className="universal-body-s text-charcoal-gray whitespace-nowrap">
                {job.location}
              </span>
            )}
            <div className="flex flex-wrap gap-2">
              {job.employmentType?.name && (
                <JobTag label={job.employmentType.name} variant="neutral" />
              )}
              {job.seniorityLevel?.name && (
                <JobTag label={job.seniorityLevel.name} variant="blue" />
              )}
            </div>
          </div>
        </div>

        {/* Learn more */}
        <Link
          href={href}
          className="universal-button-s text-ayala-blue flex shrink-0 items-center gap-1 self-end md:self-auto"
        >
          Learn More
          <ArrowRight className="size-6" />
        </Link>
      </div>
    </div>
  );
}

export function JobListingClient({
  initialJobs,
  categories,
  limit,
  overline,
  title,
  variant,
}: Props) {
  const settings = useSiteSettings();
  const jobPostingsRoute = settings?.jobPostingsRoute?.slug ?? "careers";

  const [selectedCategory, setSelectedCategory] = useState(ALL_JOBS);
  const [visibleCount, setVisibleCount] = useState(limit);

  const { data: jobs = initialJobs, isFetching } = useQuery({
    queryKey: ["jobPostings", selectedCategory],
    queryFn: () =>
      fetchJobPostings(selectedCategory === ALL_JOBS ? null : selectedCategory),
    initialData: selectedCategory === ALL_JOBS ? initialJobs : undefined,
    // staleTime: 60 * 1000,
  });

  useEffect(() => {
    setVisibleCount(limit);
  }, [selectedCategory, limit]);

  const visibleJobs = jobs.slice(0, visibleCount).filter(Boolean) as JobItem[];
  const hasMore = visibleCount < jobs.length;

  function handleCategorySelect(category: string) {
    setSelectedCategory(category);
  }

  function handleLoadMore() {
    setVisibleCount((prev) => prev + limit);
  }

  const isVariantLight = variant === "light";

  return (
    <section
      className={`${isVariantLight ? "bg-light-blue" : "bg-ayala-blue"} relative`}
    >
      <SecondaryHeroLine
        className={isVariantLight ? "border-dark-blue" : "border-ac-white"}
      />

      <div className="relative z-3 mx-auto flex max-w-[1080px] flex-col gap-12 py-10 lg:py-20">
        <div className="flex flex-col gap-6 px-4 lg:px-10">
          {overline && (
            <Overline
              text={overline}
              variant={isVariantLight ? "dark" : "light"}
            />
          )}
          {title && (
            <h2
              className={`mobile-heading-xs lg:desktop-heading-xs ${isVariantLight ? "text-deep-blue" : "text-ac-white"}`}
            >
              {title}
            </h2>
          )}
        </div>

        <div className="pl-4 lg:px-10">
          <JobListingCategories
            categories={categories}
            selectedCategory={selectedCategory}
            onSelect={handleCategorySelect}
            variant={variant}
          />
        </div>

        <div className="flex flex-col gap-10 px-4 lg:px-10">
          <div className="flex w-full flex-col">
            {isFetching ? (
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

          {hasMore && !isFetching && (
            <CTA
              label="Load More Job Listings"
              onClick={handleLoadMore}
              variant="secondary"
              className={`flex w-full items-center justify-center bg-transparent lg:w-fit ${!isVariantLight ? "border-ac-white text-ac-white hover:bg-dark-blue/50" : ""}`}
            />
          )}
        </div>
      </div>
    </section>
  );
}
