import {
  JobListingFragmentFragment,
  JobPostingsQuery,
  JobPostingsCategoriesQuery,
} from "@/lib/graphql/generated/graphql";

export type JobListingType = "main-listing" | "more-listing";
export type BgVariant = "sky-blue" | "blue";
export interface JobListingConfig {
  type?: JobListingType;
  excludeSlug?: string;
}

export interface JobListingProps {
  data: Omit<JobListingFragmentFragment, "__typename" | "shownCategories"> & {
    shownCategories?: JobListingFragmentFragment["shownCategories"];
  };
  config?: JobListingConfig;
}

export interface JobListingClientProps {
  initialJobs: JobPostingsQuery["jobPostings"];
  categories: JobPostingsCategoriesQuery["jobPostingsCategories"];
  limit: number;
  text?: JobListingFragmentFragment["text"];
  config?: JobListingConfig;
}

export interface UseJobListingProps {
  initialJobs: JobPostingsQuery["jobPostings"];
  limit: number;
  config?: JobListingConfig;
}
