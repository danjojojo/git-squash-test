"use client";

import { Overline } from "@/components/shared/Overline";
import { CTA } from "@/components/shared/CTA";
import { cn } from "@/lib/utils";
import { getCtaHref } from "@/lib/route.util";
import { ServiceCard } from "@/components/client/services/ServiceCard";
import { GSAPFade } from "@/components/shared/GSAPFade";
import type { ServicesProps } from "@/types/sections/services.types";
import { View } from "@/components/layout/View";

export function Services({ data, showOverline, bgVariant }: ServicesProps) {
  const { text, cta, services, openLinkInNewTab } = data;
  const ctaHref = getCtaHref(cta);

  return (
    <View className="mx-auto flex w-full flex-col items-center justify-center gap-16 px-4 py-10 lg:px-10 lg:py-20">
      <GSAPFade flow="fade-to-top">
        <div className="fade-to-top flex w-full max-w-[900px] flex-col items-center justify-center gap-6">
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

      <GSAPFade flow="fade-to-top" stagger={0.1} delay={0.5}>
        {services && (
          <div className="flex w-full flex-wrap items-center justify-center gap-5 lg:flex-row">
            {services?.map((service, index) => (
              <ServiceCard
                data={service}
                key={index}
                showOverline={showOverline}
                openLinkInNewTab={openLinkInNewTab}
                className="fade-to-top"
              />
            ))}
          </div>
        )}
      </GSAPFade>
    </View>
  );
}
