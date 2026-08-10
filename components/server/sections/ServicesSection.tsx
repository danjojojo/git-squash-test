import { Overline } from "@/components/shared/Overline";
import type { ServicesProps } from "@/types/sections/services.types";
import { CTA } from "@/components/shared/CTA";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { cn } from "@/lib/utils";

export function ServicesSection({
  data,
  showOverline = "featureOverline",
  bgVariant = "sky-blue",
}: ServicesProps) {
  if (!data) return null;

  const { text, cta, services, openLinkInNewTab } = data;

  const ctaHref =
    cta?.link.redirectionType === "Page" && cta.link.page?.slug
      ? `/${cta.link.page.slug}`
      : (cta?.link.url ?? "#");

  const overlineVariant = bgVariant === "blue" ? "light" : "dark";
  const titleVariant =
    bgVariant === "blue" ? "text-ac-white" : "text-deep-blue";
  const subtitleVariant =
    bgVariant === "blue" ? "text-ac-white" : "text-charcoal-gray";
  const ctaVariant = bgVariant === "blue" ? "secondary" : "primary";

  return (
    <section
      className={cn(
        bgVariant === "sky-blue" ? "bg-light-blue" : "bg-ayala-blue",
        "w-full"
      )}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-center gap-16 px-4 py-10 lg:px-10 lg:py-20">
        <div className="flex w-full max-w-[900px] flex-col items-center justify-center gap-6">
          <Overline text={text?.overline} variant={overlineVariant} />
          <h2
            className={cn(
              titleVariant,
              "lg:desktop-heading-m mobile-heading-m text-center"
            )}
          >
            {text?.title}
          </h2>
          <p
            className={cn(
              subtitleVariant,
              "lg:desktop-label-s mobile-label-s max-w-[554px] text-center"
            )}
          >
            {text?.subtitle}
          </p>
          <CTA
            as="link"
            href={ctaHref}
            label={cta?.label || "Explore Services"}
            variant={ctaVariant}
            className={cn(ctaVariant === "secondary" && "border-none")}
          />
        </div>
        {services && (
          <div className="flex w-full flex-wrap justify-center items-center gap-5 lg:flex-row">
            {services?.map((service, index) => (
              <ServiceCard
                data={service}
                key={index}
                showOverline={showOverline}
                openLinkInNewTab={openLinkInNewTab}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
