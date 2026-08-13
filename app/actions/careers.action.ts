"use server";

import { graphql } from "@/lib/graphql/client";
import { JOB_POSTING_LISTING_QUERY } from "@/lib/graphql/queries/jobPostingQuery";
import type { JobPostingsQuery } from "@/lib/graphql/generated/graphql";

export async function fetchJobPostings(
  categoryName: string | null,
  exclude: string | null
) {
  const data = await graphql.fetch<JobPostingsQuery>({
    query: JOB_POSTING_LISTING_QUERY,
    variables: {
      categoryName: categoryName ?? undefined,
      exclude: exclude ?? undefined,
    },
    next: {
      revalidate: 3600,
      tags: ["job-postings"],
    },
  });
  return data.jobPostings;
}
