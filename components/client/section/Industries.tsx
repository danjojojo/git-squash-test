"use client";

import { cn } from "@/lib/utils";
import { CTA } from "@/components/shared/CTA";
import { getCtaHref } from "@/lib/route.util";
import { View } from "@/components/layout/View";
import { hasOrphanedCard } from "@/lib/math.util";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { Overline } from "@/components/shared/Overline";
import { IndustryCard } from "../industries/IndustryCard";
import { LeftCurvedLine } from "@/lib/lines/left-curved-line.util";
import type { IndustriesProps } from "@/types/sections/industries.types";

export function Industries({ data }: IndustriesProps) {
  const { text, cta, industries } = data;
  const ctaHref = getCtaHref(cta);

  return (
    <View className="relative mx-auto flex flex-col items-center justify-center gap-6 overflow-hidden px-4 py-10 lg:gap-16 lg:px-0 lg:py-20">
      <LeftCurvedLine />
      <GSAPFade flow="fade-to-top">
        <div className="fade-to-top relative z-3 flex flex-col items-center justify-center gap-6 lg:max-w-[690px] xl:max-w-[900px]">
          <Overline text={text?.overline} />
          <h2 className="lg:desktop-heading-s mobile-heading-s text-ac-white text-center">
            {text?.title}
          </h2>
          <CTA
            as="link"

            label={cta?.label || "Explore Industries"}
            newTab={cta?.link?.newTab}
            variant="secondary"
            href={ctaHref}
            className="hidden border-none bg-white lg:flex"
          />
        </div>
      </GSAPFade>
      {industries && industries.length > 0 && (
        <GSAPFade
          flow="fade-to-top"
          stagger={0.1}
          delay={0.3}
          className={cn(
            "relative z-3 flex w-full flex-row flex-wrap items-center justify-center gap-6",
            hasOrphanedCard(industries.length) && "lg:!max-w-[1280px]" 
          )}
        >
          {industries.map((industry, index) => {
            if (!industry) return null;
            return (
              <IndustryCard
                data={industry}
                key={index}
                className="fade-to-top"
                variant="industries"
              />
            );
          })}
        </GSAPFade>
      )}
      <GSAPFade flow="fade-to-top">
        <CTA
          as="link"
          label={cta?.label || "Explore Industries"}
          newTab={cta?.link?.newTab}
          variant="secondary"
          href={ctaHref}
          className="fade-to-top flex border-none bg-white lg:hidden"
        />
      </GSAPFade>
    </View>
  );
}
