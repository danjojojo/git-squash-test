"use client";

import { MapPin } from "lucide-react";
import { CTA } from "@/components/shared/CTA";
import { View } from "@/components/layout/View";
import { Overline } from "@/components/shared/Overline";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { useAnchorScroll } from "@/hooks/useAnchorScroll";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { VerticalLine } from "@/lib/lines/vertical-line-util";
import type { JobPostingHeroProps } from "@/types/hero/secondary-hero.types";

export function JobPostingHero(props: JobPostingHeroProps) {
  const { breadcrumbs, overline, title, scrollToCta, subtitle, company } =
    props;
  const { scrollToSection } = useAnchorScroll();

  return (
    <section className="bg-ayala-blue border-ac-white w-full border-b">
      <View className="border-ac-white relative mx-auto w-full lg:border-r pt-[64px] lg:pt-[95px]">
        <VerticalLine />

        {breadcrumbs && breadcrumbs.length > 0 && (
          <div className="relative z-1 mr-2 border-b border-white lg:mr-0 xl:ml-20 lg:ml-10">
            <Breadcrumbs breadcrumbs={breadcrumbs} />
          </div>
        )}

        <div className="relative">
          <GSAPFade
            stagger={0.2}
            flow="fade-to-top"
            className="flex flex-col items-center justify-center px-4 pt-16 pb-10 text-center lg:px-10 lg:pb-[116px]"
          >
            <div className="flex w-full max-w-[785px] flex-col justify-center gap-6 lg:items-center">
              <div className="flex w-full flex-col gap-6 text-left lg:items-center lg:text-center">
                <Overline text={overline} className="fade-to-top" />
                <h1 className="lg:desktop-heading-m mobile-heading-m text-ac-white fade-to-top w-full">
                  {title}
                </h1>
                {company && (
                  <p className="text-ac-white lg:desktop-label-s mobile-label-s fade-to-top w-full max-w-[554px]">
                    {company}
                  </p>
                )}
              </div>

              <div className="flex flex-col-reverse justify-center gap-5 lg:flex-row lg:items-center">
                {scrollToCta && (
                  <CTA
                    label={scrollToCta.label}
                    variant="secondary"
                    className="fade-to-top w-fit"
                    onClick={() => scrollToSection(scrollToCta.sectionId)}
                  />
                )}
                <p className="fade-to-top flex gap-2">
                  <MapPin className="text-ac-white" strokeWidth={1} />
                  <span className="text-ac-white universal-button-l">
                    {subtitle}
                  </span>
                </p>
              </div>
            </div>
          </GSAPFade>
        </div>
      </View>
    </section>
  );
}
