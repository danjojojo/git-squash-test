import Image from "next/image";
import { CTA } from "@/components/shared/CTA";
import { getCtaHref } from "@/lib/route.util";
import { View } from "@/components/layout/View";
import { resolveMediaFormatUrl, resolveMediaUrl } from "@/lib/url.util";
import { Overline } from "@/components/shared/Overline";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { LeftCurvedLine } from "@/lib/lines/left-curved-line.util";
import type { CareersProps } from "@/types/sections/careers.types";

export function Careers({ data }: CareersProps) {
  const { text, cta, cutoutImage, largeImageLeft, largeImageRight } = data;
  const ctaHref = getCtaHref(cta);

  return (
    <View className="relative mx-auto flex flex-col items-center gap-10 px-4 pt-10 lg:gap-16 lg:px-10 lg:pt-20">
      <LeftCurvedLine variant="dark" />
      <GSAPFade flow="fade-to-top">
        <div className="fade-to-top relative z-3 flex flex-col items-center gap-6 text-center lg:max-w-[690px] lg:gap-8 xl:max-w-[900px]">
          <Overline text={text?.overline} variant="dark" />
          <h2 className="mobile-heading-m lg:desktop-heading-m text-deep-blue">
            {text?.title}
          </h2>
          <p className="mobile-label-l lg:desktop-label-l text-charcoal-gray lg:max-w-[559px] xl:max-w-[900px]">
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
        <div className="relative z-3 flex w-full flex-row gap-6 pb-10 lg:justify-end lg:gap-6 lg:pb-20 xl:pb-0">
          <div className="fade-to-top relative left-10 hidden h-[300px] w-[255px] lg:h-[535px] lg:w-[555px] xl:block">
            <Image
              src={resolveMediaFormatUrl(cutoutImage, "medium")}
              alt={cutoutImage.alternativeText ?? "Careers cutout"}
              fill
              className="object-contain"
              sizes="(max-width: 1024px) 100vw, 381px"
            />
          </div>
          {/* Cutout Image - Left side on desktop */}
          <div className="fade-to-top relative h-[200px] w-full lg:h-[452px] lg:w-[381px]">
            <Image
              src={resolveMediaFormatUrl(largeImageLeft, "medium")}
              alt={largeImageLeft.alternativeText ?? "Careers image"}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 381px"
            />
          </div>

          <div className="fade-to-top relative h-[200px] w-full lg:h-[452px] lg:w-[381px]">
            <Image
              src={resolveMediaFormatUrl(largeImageRight, "medium")}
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
