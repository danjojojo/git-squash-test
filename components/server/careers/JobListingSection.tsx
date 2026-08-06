import {
  getJobPostings,
  getJobPostingCategories,
} from "@/services/careers.service";
import { isMobile } from "@/lib/ssr.util";
import { JobListingClient } from "@/components/client/careers/JobListingClient";
import type { JobListingFragmentFragment } from "@/lib/graphql/generated/graphql";

const DESKTOP_LIMIT = 8;
const MOBILE_LIMIT = 5;

type Props = {
  data: JobListingFragmentFragment;
  variant?: "dark" | "light";
};

export async function JobListingSection({ data, variant = "light" }: Props) {
  const [jobs, categories, mobile] = await Promise.all([
    getJobPostings(null),
    getJobPostingCategories(),
    isMobile(),
  ]);

  const limit = mobile ? MOBILE_LIMIT : DESKTOP_LIMIT;
  const categoryNames = (categories ?? [])
    .map((c) => c?.name)
    .filter(Boolean) as string[];

  const overline = data.text?.overline ?? undefined;
  const title = data.text?.title ?? undefined;

  return (
    <JobListingClient
      initialJobs={jobs ?? []}
      categories={categoryNames}
      limit={limit}
      overline={overline}
      title={title}
      variant={variant}
    />
  );
}
