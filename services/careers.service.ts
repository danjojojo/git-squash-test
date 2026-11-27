import { cache } from "react";
import { isMobile } from "@/lib/ssr.util";
import { graphql } from "@/lib/graphql/client";
import {
  JOB_POSTING_QUERY,
  JOB_POSTING_FORM_QUERY,
  JOB_POSTING_LISTING_QUERY,
  JOB_POSTING_CATEGORIES_QUERY,
  JOB_LISTING_SHOWN_CATEGORIES_QUERY,
  JOB_POSTING_IS_OPEN_QUERY,
} from "@/lib/graphql/queries/jobPostingQuery";
import {
  JobPostingsQuery,
  JobPostingQuery,
  JobPostingsCategoriesQuery,
  JobListingShownCategoriesQuery,
  JobPostingFormQuery,
} from "@/lib/graphql/generated/graphql";
import type { FetchJobPostingsServiceParams } from "@/types/services.types";
import {
  LISTING_DESKTOP_LIMIT,
  LISTING_MOBILE_LIMIT,
} from "@/lib/constants/job-listing.constants";

export async function getJobPostings({
  categoryName,
  exclude,
  limit,
  start,
}: FetchJobPostingsServiceParams = {}) {
  const fallbackLimit =
    limit ??
    ((await isMobile()) ? LISTING_MOBILE_LIMIT : LISTING_DESKTOP_LIMIT);
  const data = await graphql.fetch<JobPostingsQuery>({
    query: JOB_POSTING_LISTING_QUERY,
    variables: {
      categoryName: categoryName ?? undefined,
      exclude: exclude ?? undefined,
      limit: limit ?? fallbackLimit,
      start: start ?? 0,
    },
    next: {
      revalidate: 3600,
      tags: ["job-postings"],
    },
  });
  return data.jobPostings_connection ?? { nodes: [], pageInfo: { total: 0 } };
}

export const getJobPostingCategories = cache(async () => {
  const data = await graphql.fetch<JobPostingsCategoriesQuery>({
    query: JOB_POSTING_CATEGORIES_QUERY,
    next: {
      revalidate: 3600,
      tags: ["job-posting-categories"],
    },
  });
  return data.jobPostingsCategories;
});

export const getJobListingShownCategories = cache(async (slug: string) => {
  const data = await graphql.fetch<JobListingShownCategoriesQuery>({
    query: JOB_LISTING_SHOWN_CATEGORIES_QUERY,
    variables: { slug },
    next: {
      revalidate: 3600,
      tags: ["pages"],
    },
  });
  const listing = data.pages[0]?.careersContent?.find(
    (section) => section?.__typename === "ComponentCareersJobListing"
  );
  return listing?.__typename === "ComponentCareersJobListing"
    ? listing.shownCategories
    : undefined;
});

export const getJobPostingBySlug = cache(async (slug: string) => {
  const data = await graphql.fetch<JobPostingQuery>({
    query: JOB_POSTING_QUERY,
    variables: { slug },
    next: {
      revalidate: 3600,
      tags: ["job-postings"],
    },
  });
  return data.jobPostings[0] ?? null;
});

export const getJobPostingForm = cache(async () => {
  const data = await graphql.fetch<JobPostingFormQuery>({
    query: JOB_POSTING_FORM_QUERY,
    next: {
      revalidate: 3600,
      tags: ["job-posting-form"],
    },
  });
  return data;
});

export async function isJobPostingOpen(documentId: string): Promise<boolean> {
  const data = await graphql.fetch<{
    jobPosting: { closeApplications: boolean } | null;
  }>({
    query: JOB_POSTING_IS_OPEN_QUERY,
    variables: { documentId },
    next: {
      revalidate: 3600,
      tags: ["job-postings"],
    },
  });
  return data.jobPosting?.closeApplications === false;
}
