import type { JobPostingsQuery } from "@/lib/graphql/generated/graphql";

export type JobItem = NonNullable<JobPostingsQuery["jobPostings"][number]>;

export interface JobCardProps {
  job: JobItem;
  href: string;
}
