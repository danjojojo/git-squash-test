"use client";

import { cn } from "@/lib/utils";
import { CTA } from "@/components/shared/CTA";
import { getCtaHref } from "@/lib/route.util";
import { View } from "@/components/layout/View";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { Overline } from "@/components/shared/Overline";
import { ServiceCard } from "@/components/client/services/ServiceCard";
import { ZigzagLine, ZigzagMobileLine } from "@/lib/lines/zigzag-line.util";
import type { ServicesProps } from "@/types/sections/services.types";
import { hasOrphanedCard } from "@/lib/math.util";

export function Services({ data, showOverline, bgVariant }: ServicesProps) {
  const { text, cta, services, openLinkInNewTab } = data;
  const ctaHref = getCtaHref(cta);

  return (
    <View className="relative mx-auto flex w-full flex-col items-center justify-center gap-16 overflow-x-visible px-4 pt-10 lg:px-0 lg:py-20">
      <ZigzagLine
        className="z-1"
        variant={bgVariant === "blue" ? "light" : "dark"}
        hideMobileLine
      />
      <GSAPFade flow="fade-to-top">
        <div className="fade-to-top relative z-3 flex w-full max-w-[900px] flex-col items-center justify-center gap-6">
          <Overline
            text={text?.overline}
            variant={bgVariant === "blue" ? "light" : "dark"}
          />
          <h2
            className={cn(
              bgVariant === "blue" ? "text-ac-white" : "text-deep-blue",
              "lg:desktop-heading-m mobile-heading-m text-center"
            )}
          >
            {text?.title}
          </h2>
          <p
            className={cn(
              bgVariant === "blue" ? "text-ac-white" : "text-charcoal-gray",
              "lg:desktop-label-s mobile-label-s max-w-[554px] text-center"
            )}
          >
            {text?.subtitle}
          </p>
          <CTA
            as="link"
            href={ctaHref}
            label={cta?.label || "Explore Services"}
            variant={bgVariant === "blue" ? "secondary" : "primary"}
            className="border-none"
          />
        </div>
      </GSAPFade>

      <GSAPFade
        flow="fade-to-top"
        stagger={0.1}
        delay={0.5}
        className="relative w-full"
      >
        {services && services.length > 0 && (
          <div
            className={cn(
              "relative z-3 mx-auto flex w-full flex-row flex-wrap items-center justify-center gap-6 py-10 lg:py-0",
              hasOrphanedCard(services.length) && "lg:!max-w-[1280px]"
            )}
          >
            {services?.map((service, index) => (
              <ServiceCard
                data={service}
                key={index}
                showOverline={showOverline}
                openLinkInNewTab={openLinkInNewTab}
                className="fade-to-top relative z-3"
              />
            ))}
            <ZigzagMobileLine
              className="relative z-1"
              variant={bgVariant === "blue" ? "light" : "dark"}
            />
          </div>
        )}
      </GSAPFade>
    </View>
  );
}
