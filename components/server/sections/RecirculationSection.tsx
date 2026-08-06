import { Recirculation } from "@/components/client/section/Recirculation";
import { CTA } from "@/components/shared/CTA";
import { Overline } from "@/components/shared/Overline";
import { resolveLinkUrl } from "@/lib/url.util";
import { getIndustriesListing } from "@/services/industries.service";
import { getServicesListing } from "@/services/services.service";
import type { RecirculationSectionProps } from "@/types/sections/recirculation.types";

export async function RecirculationSection({
  data,
  exclude,
}: RecirculationSectionProps) {
  if (!data) return null;
  const { text, cta, content } = data;
  let recirculationData: RecirculationSectionProps["content"] | null;

  if (content === "Industries") {
    recirculationData = await getIndustriesListing(null, exclude);
  } else {
    recirculationData = await getServicesListing(null, exclude);
  }

  return (
    <section className="bg-ayala-blue w-full">
      <div className="mx-auto flex max-w-[1440px] flex-col justify-center px-4 pt-10 pb-5 lg:items-center lg:gap-20 lg:px-10 lg:py-20">
        <div className="flex flex-col items-start gap-6 lg:items-center">
          <Overline text={text?.overline} variant="light" />
          <h2 className="text-ac-white lg:desktop-heading-m mobile-heading-m">
            {text?.title}
          </h2>
          <CTA
            as="link"
            href={resolveLinkUrl(cta?.link)}
            label={cta?.label || "View More"}
            variant="secondary"
            newTab={cta?.link.newTab}
            className="border-transparent"
          />
        </div>
      </div>
      <Recirculation type={content} data={recirculationData} />
    </section>
  );
}
