import type { JobPostingsQuery } from "@/lib/graphql/generated/graphql";

export type JobItem = NonNullable<JobPostingsQuery["jobPostings_connection"]>["nodes"][number];

export interface JobCardProps {
  job: JobItem;
  href: string;
  className?: string;
}

export interface JobCardSkeletonProps {
  className?: string;
}
