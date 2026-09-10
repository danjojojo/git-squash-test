import { RecaptchaV3Provider } from "@/providers/recaptcha.provider";
import { JobPostingHero } from "@/components/client/hero/JobPostingHero";
import { JobListingSection } from "@/components/server/careers/JobListingSection";
import { ApplicationSection } from "@/components/server/careers/ApplicationSection";
import { RequirementsSection } from "@/components/server/careers/RequirementsSection";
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
      <RecaptchaV3Provider>
        <JobPostingHero
          overline={data?.category?.name}
          title={data?.title}
          subtitle={data?.location}
          company={data?.company}
          breadcrumbs={[
            { label: title, href: `/${landing}` },
            { label: data.title },
          ]}
          scrollToCta={{
            label: "Apply Now",
            sectionId: "form",
          }}
        />
        <RequirementsSection requirements={data.jobRequirements} />
        <ApplicationSection jobPostingId={data.documentId} />
        <JobListingSection
          data={{
            text: {
              overline: "Open Positions",
              title: "View Related Opportunities",
            },
          }}
          config={{
            type: "more-listing",
            excludeSlug: detail,
          }}
        />
      </RecaptchaV3Provider>
    </>
  );
}
