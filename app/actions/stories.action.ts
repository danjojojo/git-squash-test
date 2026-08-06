"use server";

import { getStoriesListing } from "@/services/stories.service";

export async function fetchStoriesListing(
  category: string | null,
  type: string | null,
  exclude: string | null
) {
  return getStoriesListing(category, type, exclude);
}
