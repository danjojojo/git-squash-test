import Image from "next/image";
import { CTA } from "@/components/shared/CTA";
import { getCtaHref } from "@/lib/route.util";
import { resolveMediaUrl } from "@/lib/url.util";
import { Overline } from "@/components/shared/Overline";
import { CareersProps } from "@/types/sections/careers.types";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { View } from "@/components/layout/View";

export function Careers({ data }: CareersProps) {
  const { text, cta, cutoutImage, largeImageLeft, largeImageRight } = data;
  const ctaHref = getCtaHref(cta);

  return (
    <View className="mx-auto flex max-w-[1440px] flex-col items-center gap-10 lg:gap-16">
      <GSAPFade flow="fade-to-top">
        <div className="fade-to-top flex flex-col items-center gap-6 text-center lg:gap-8">
          <Overline text={text?.overline} variant="dark" />
          <h2 className="mobile-heading-m lg:desktop-heading-m text-deep-blue">
            {text?.title}
          </h2>
          <p className="mobile-label-l lg:desktop-label-l text-charcoal-gray max-w-[900px]">
            {text?.subtitle}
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
      </GSAPFade>
      <GSAPFade flow="fade-to-top" delay={0.3} className="w-full" stagger={0.1}>
        <div className="relative flex w-full flex-row gap-6 pb-10 lg:justify-end lg:gap-6 lg:pb-20">
          <div className="fade-to-top absolute bottom-0 left-10 hidden h-[300px] w-[255px] lg:h-[535px] lg:w-[555px] xl:block">
            <Image
              src={resolveMediaUrl(cutoutImage.url)}
              alt={cutoutImage.alternativeText ?? "Careers cutout"}
              fill
              className="object-contain"
              sizes="(max-width: 1024px) 100vw, 381px"
            />
          </div>
          {/* Cutout Image - Left side on desktop */}
          <div className="fade-to-top relative h-[200px] w-full lg:h-[452px] lg:w-[381px]">
            <Image
              src={resolveMediaUrl(largeImageLeft.url)}
              alt={largeImageLeft.alternativeText ?? "Careers image"}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 381px"
            />
          </div>

          <div className="fade-to-top relative h-[200px] w-full lg:h-[452px] lg:w-[381px]">
            <Image
              src={resolveMediaUrl(largeImageRight.url)}
              alt={largeImageRight.alternativeText ?? "Careers image"}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 381px"
            />
          </div>
        </div>
      </GSAPFade>
    </View>
  );
}
