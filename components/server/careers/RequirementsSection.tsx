import "@/styles/ckeditor.css";
import { sanitizeCkeditorHtml } from "@/lib/sanitize.util";
import { Overline } from "@/components/shared/Overline";
import type { JobPostingQuery } from "@/lib/graphql/generated/graphql";

type JobRequirement = NonNullable<
  NonNullable<JobPostingQuery["jobPostings"][number]>["jobRequirements"]
>[number];

interface RequirementsSectionProps {
  requirements: JobRequirement[] | null;
}

export function RequirementsSection({
  requirements,
}: RequirementsSectionProps) {
  if (!requirements || !requirements.length) return null;

  return (
    <section className="bg-ac-white border-extra-light-gray border-t px-4 py-10 lg:px-10 lg:py-20">
      <div className="flex justify-center">
        <div className="flex w-full max-w-[720px] flex-col gap-10">
          {requirements.map((req, index) => (
            <div key={index} className="flex flex-col gap-8">
              {req?.overline && <Overline text={req.overline} variant="dark" />}
              {req?.content && (
                <div
                  className="ckeditor-content requirements-content universal-body-l text-charcoal-gray"
                  dangerouslySetInnerHTML={{
                    __html: sanitizeCkeditorHtml(req.content),
                  }}
                />
              )}
              {requirements.length > 1 && index < requirements.length - 1 && (
                <div className="border-ac-orange border-1 border-b" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
