import {
  LISTING_DESKTOP_LIMIT,
  LISTING_MOBILE_LIMIT,
  RELATED_LIMIT,
} from "@/lib/constants/job-listing.constants";
import {
  getJobPostings,
  getJobPostingCategories,
} from "@/services/careers.service";
import { isMobile } from "@/lib/ssr.util";
import { JobListingClient } from "@/components/client/careers/JobListingClient";
import type { JobListingProps } from "@/types/careers/job-listing.types";

export async function JobListingSection({
  data,
  config = {
    type: "main-listing",
  },
}: JobListingProps) {
  const [jobs, mobile] = await Promise.all([getJobPostings(null), isMobile()]);

  const { text, shownCategories } = data;

  const categories = shownCategories?.length
    ? shownCategories
    : await getJobPostingCategories();

  const limit = (() => {
    switch (config?.type) {
      case "main-listing":
      default:
        return mobile ? LISTING_MOBILE_LIMIT : LISTING_DESKTOP_LIMIT;
      case "more-listing":
        return RELATED_LIMIT;
    }
  })();

  return (
    <JobListingClient
      initialJobs={jobs}
      categories={categories}
      limit={limit}
      text={text}
      config={config}
    />
  );
}
