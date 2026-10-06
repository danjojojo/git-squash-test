"use server";

import { getStoriesListing } from "@/services/stories.service";
import { LISTING_DESKTOP_LIMIT } from "@/lib/constants/stories.constants";

export async function fetchStoriesListing(
  category: string | null,
  type: string | null,
  exclude: string | null,
  limit: number,
  start: number
) {
  if (!Number.isInteger(limit) || limit < 1 || limit > LISTING_DESKTOP_LIMIT) {
    throw new Error("Invalid stories limit");
  }
  if (!Number.isInteger(start) || start < 0) {
    throw new Error("Invalid stories start");
  }

  const page = await getStoriesListing({ category, type, exclude, limit, start });

  if (start > 0 && start >= page.total) {
    throw new Error("Invalid stories start");
  }

  return page;
}
