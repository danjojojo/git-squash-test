import { getJobPostingForm } from "@/services/careers.service";
import { resolveLinkUrl } from "@/lib/url.util";
import { JobApplicationForm } from "@/components/client/careers/JobApplicationForm";

interface ApplicationSectionProps {
  /** Strapi document ID of the job posting — required for the mutation. */
  jobPostingId: string;
}

const EMAIL_REGEX = /([a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,})/g;

function DisclaimerText({ text }: { text: string }) {
  const parts = text.split(EMAIL_REGEX);

  return (
    <p className="universal-body-s text-charcoal-gray mt-6 w-full">
      {parts.map((part, i) =>
        EMAIL_REGEX.test(part) ? (
          <a
            key={i}
            href={`mailto:${part}`}
            className="text-ayala-blue underline underline-offset-2 hover:opacity-80"
          >
            {part}
          </a>
        ) : (
          part
        ),
      )}
    </p>
  );
}

export async function ApplicationSection({
  jobPostingId,
}: ApplicationSectionProps) {
  const formData = await getJobPostingForm();
  const formConfig = formData?.jobPostingForm;

  const privacyPolicyHref = resolveLinkUrl(formConfig?.privacyPolicyLink);
  const termsHref = resolveLinkUrl(formConfig?.termsAndConditionLink);
  const disclaimer =
    formConfig?.disclaimer ??
    "* Your personal data is collected and processed in accordance with the Data Privacy Act of 2012 (RA 10173). AC Logistics International is committed to protecting your information. For concerns, contact our Data Protection Officer at privacy@aclogistics.com.";

  return (
    <section id="form" className="bg-light-blue w-full py-16 lg:py-[120px]">
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-20">
        {/* Heading */}
        <div className="mb-10 flex flex-col gap-4 lg:mb-12">
          <h2 className="mobile-heading-xs lg:desktop-heading-xs text-deep-blue">
            Apply for This Position
          </h2>
          <p className="universal-body-l text-charcoal-gray max-w-[500px]">
            We&apos;d love to hear from you. Fill in the form below and our team
            will be in touch.
          </p>
        </div>

        {/* Form card */}
        <div className="bg-white p-6 lg:p-12">
          <JobApplicationForm
            jobPostingId={jobPostingId}
            privacyPolicyHref={privacyPolicyHref}
            termsHref={termsHref}
          />
        </div>

        {/* Footer note */}
        <DisclaimerText text={disclaimer} />
      </div>
    </section>
  );
}
