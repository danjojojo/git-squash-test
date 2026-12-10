"use client";

import { CTA } from "@/components/shared/CTA";
import { getCtaHref } from "@/lib/route.util";
import { View } from "@/components/layout/View";
import { Overline } from "@/components/shared/Overline";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { IndustryCard } from "../industries/IndustryCard";
import { ZigzagLine } from "@/lib/lines/zigzag-line.util";
import type { ExpertiseProps } from "@/types/sections/expertise.types";

export function Expertise({ data, industries }: ExpertiseProps) {
  const { text, cta } = data;
  const ctaHref = getCtaHref(cta);

  return (
    <View className="relative mx-auto flex flex-col gap-16 px-4 lg:px-0 py-10 lg:py-20">
      <ZigzagLine />
      <GSAPFade
        flow="fade-to-top"
        stagger={0.2}
        className="mx-auto flex max-w-[900px] flex-1 flex-col items-center gap-6"
      >
        <Overline text={text?.overline} className="fade-to-top" />
        <h1 className="lg:desktop-heading-xs mobile-heading-xs fade-to-top text-center text-white">
          {text?.title}
        </h1>
        <p className="lg:desktop-label-s mobile-label-s fade-to-top max-w-[554px] text-center text-white">
          {text?.subtitle}
        </p>
        <CTA
          as="link"
          href={ctaHref}
          variant="secondary"
          label={cta?.label || "Get in Touch"}
          className="fade-to-top w-fit border-none"
        />
      </GSAPFade>

      {industries && (
        <GSAPFade
          flow="fade-to-top"
          stagger={0.2}
          className="flex flex-row flex-wrap items-center justify-center gap-5"
        >
          {industries?.map((industry, index) => {
            if (!industry) return null;
            return (
              <IndustryCard
                key={index}
                data={industry}
                className="fade-to-top relative z-3"
              />
            );
          })}
        </GSAPFade>
      )}
    </View>
  );
}
