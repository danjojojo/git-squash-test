import Image from "next/image";
import { Overline } from "@/components/shared/Overline";
import { CTA } from "@/components/shared/CTA";
import { resolveMediaUrl } from "@/lib/url.util";
import type { CareersProps } from "@/types/sections/careers.types";

export function CareersSection({ data }: CareersProps) {
  const { text, cta, cutoutImage, largeImageLeft, largeImageRight } = data;

  if (!cutoutImage || !largeImageLeft || !largeImageRight) {
    return null;
  }

  const ctaHref =
    cta?.link?.redirectionType === "Page"
      ? `/${cta.link.page?.slug ?? ""}`
      : (cta?.link?.url ?? "#");

  return (
    <section className="bg-light-blue relative w-full overflow-hidden px-4 pt-10 lg:px-10 lg:pt-20">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-10 lg:gap-16">
        {/* Text Block */}
        {text && (
          <div className="flex flex-col items-center gap-6 text-center lg:gap-8">
            <Overline text={text.overline} variant="dark" />
            <h2 className="mobile-heading-m lg:desktop-heading-m text-deep-blue">
              {text.title}
            </h2>
            <p className="mobile-label-l lg:desktop-label-l text-charcoal-gray max-w-[900px]">
              {text.subtitle}
            </p>
            {cta && (
              <CTA
                as="link"
                type="Page"
                href={ctaHref}
                label={cta.label}
                variant="primary"
                newTab={cta.link.newTab}
              />
            )}
          </div>
        )}
        {/* Images Grid */}
        <div className="relative flex w-full flex-row gap-6 lg:justify-end lg:gap-6 lg:pb-20 pb-10">
          <div className="absolute xl:block bottom-0 left-10 hidden h-[300px] w-[255px] lg:h-[535px] lg:w-[555px]">
            <Image
              src={resolveMediaUrl(cutoutImage.url)}
              alt={cutoutImage.alternativeText ?? "Careers cutout"}
              fill
              className="object-contain"
              sizes="(max-width: 1024px) 100vw, 381px"
            />
          </div>
          {/* Cutout Image - Left side on desktop */}
          <div className="relative h-[200px] w-full lg:h-[452px] lg:w-[381px]">
            <Image
              src={resolveMediaUrl(largeImageLeft.url)}
              alt={largeImageLeft.alternativeText ?? "Careers image"}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 381px"
            />
          </div>

          <div className="relative h-[200px] w-full lg:h-[452px] lg:w-[381px]">
            <Image
              src={resolveMediaUrl(largeImageRight.url)}
              alt={largeImageRight.alternativeText ?? "Careers image"}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 381px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
