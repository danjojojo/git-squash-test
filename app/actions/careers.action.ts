"use server";

import { getJobPostings } from "@/services/careers.service";
import type { FetchJobPostingsServiceParams } from "@/types/services.types";

export async function fetchJobPostings({
  categoryName,
  exclude,
  limit,
  offset,
}: FetchJobPostingsServiceParams) {
  return await getJobPostings({ categoryName, exclude, limit, offset });
}
