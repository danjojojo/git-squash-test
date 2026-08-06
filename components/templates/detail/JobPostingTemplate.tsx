import { JobPostingHero } from "@/components/client/hero/JobPostingHero";
import { RequirementsSection } from "@/components/server/careers/RequirementsSection";
import { ApplicationSection } from "@/components/server/careers/ApplicationSection";
import { JobListingSection } from "@/components/server/careers/JobListingSection";
import type { JobPostingTemplateProps } from "@/types/pages/detail.types";

export function JobPostingTemplate({
  data,
  title,
  landing,
  detail,
}: JobPostingTemplateProps) {
  if (!data) return null;

  return (
    <>
      <JobPostingHero
        overline={data?.category?.name}
        title={data?.title}
        subtitle={data?.location}
        breadcrumbs={[
          { label: title, href: `/${landing}` },
          { label: data.title },
        ]}
        cta={{
          label: "Apply Now",
          link: {
            newTab: false,
            url: `${landing}/${detail}#form`,
            redirectionType: "External",
            page: null,
          },
        }}
      />
      <RequirementsSection requirements={data.jobRequirements} />
      <ApplicationSection jobPostingId={data.documentId} />
      <JobListingSection
        data={{
          __typename: "ComponentCareersJobListing",
          text: {
            overline: "Open Positions",
            title: "View Related Opportunities",
          },
        }}
        variant="dark"
      />
    </>
  );
}
