"use server";

import { getStoriesListing } from "@/services/stories.service";

export async function fetchStoriesListing(
  category: string | null,
  type: string | null,
  exclude: string | null,
  limit: number,
  start: number
) {
  return getStoriesListing({ category, type, exclude, limit, start });
}
