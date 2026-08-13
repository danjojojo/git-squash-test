import { cn } from "@/lib/utils";
import type { JobCardSkeletonProps } from "@/types/careers/job-card.types";

export function JobCardSkeleton({ className }: JobCardSkeletonProps = {}) {
  return (
    <div
      className={cn(
        className,
        "bg-ac-white border-b-light-gray/50 w-full border-b"
      )}
    >
      <div className="flex flex-col gap-3 px-6 py-4 md:flex-row md:items-center md:gap-4">
        {/* Title + category skeleton */}
        <div className="flex min-w-0 flex-1 flex-col justify-between gap-1 lg:flex-row">
          <div className="flex flex-col gap-2">
            {/* Category skeleton */}
            <div className="bg-light-gray h-3 w-20 animate-pulse rounded-full" />
            {/* Title skeleton */}
            <div className="bg-light-gray h-4 w-48 animate-pulse rounded-full" />
          </div>
          {/* Meta info skeleton */}
          <div className="flex shrink-0 flex-col flex-wrap gap-2 md:flex-nowrap md:gap-x-4 md:gap-y-2 lg:flex-row lg:items-center">
            {/* Location skeleton */}
            <div className="bg-light-gray h-3 w-32 animate-pulse rounded-full" />
            {/* Tags skeleton */}
            <div className="flex flex-wrap gap-2">
              <div className="bg-light-gray h-6 w-24 animate-pulse rounded-md" />
              <div className="bg-light-gray h-6 w-20 animate-pulse rounded-md" />
            </div>
          </div>
        </div>

        {/* Learn more button skeleton */}
        <div className="bg-light-gray h-10 w-32 animate-pulse self-end rounded-full md:self-auto" />
      </div>
    </div>
  );
}
