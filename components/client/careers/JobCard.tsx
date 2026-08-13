import Link from "next/link";
import { cn } from "@/lib/utils";
import { JobTag } from "./JobTag";
import { ArrowRightIcon } from "@phosphor-icons/react";
import type { JobCardProps } from "@/types/careers/job-card.types";

export function JobCard({ job, href, className }: JobCardProps) {
  return (
    <div
      className={cn(
        className,
        "bg-ac-white border-b-light-gray/50 w-full border-b"
      )}
    >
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
          <ArrowRightIcon weight="thin" className="size-6" />
        </Link>
      </div>
    </div>
  );
}
