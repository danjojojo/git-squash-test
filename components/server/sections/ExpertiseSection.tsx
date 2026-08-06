import { Overline } from "@/components/shared/Overline";
import { CTA } from "@/components/shared/CTA";
import { ExpertiseProps } from "@/types/sections/expertise.types";
import { getIndustriesListing } from "@/services/industries.service";
import { IndustryCard } from "@/components/shared/IndustryCard";

export async function ExpertiseSection({ data }: ExpertiseProps) {
  if (!data) return null;

  const { text, cta } = data;

  const ctaHref =
    cta?.link?.redirectionType === "Page"
      ? `/${cta.link.page?.slug ?? ""}`
      : (cta?.link?.url ?? "#");

  const industries = await getIndustriesListing();

  return (
    <section className="bg-deep-blue w-full py-10 lg:py-20">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-16 px-4 lg:px-0">
        <div className="mx-auto flex max-w-[900px] flex-col items-center gap-6">
          <Overline text={text?.overline} />
          <h1 className="lg:desktop-heading-xs mobile-heading-xs text-center text-white">
            {text?.title}
          </h1>
          <p className="lg:desktop-label-s mobile-label-s max-w-[554px] text-center text-white">
            {text?.subtitle}
          </p>
          <CTA
            as="link"
            href={ctaHref}
            variant="secondary"
            label={cta?.label || "Get in Touch"}
            className="w-fit border-none"
          />
        </div>
        <div className="flex flex-row flex-wrap items-center justify-center gap-5">
          {industries?.map((industry, index) => (
            <IndustryCard key={index} data={industry} />
          ))}
        </div>
      </div>
    </section>
  );
}
