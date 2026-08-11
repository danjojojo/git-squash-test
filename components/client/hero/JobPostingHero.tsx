"use client";

import { Overline } from "@/components/shared/Overline";
import { CTA } from "@/components/shared/CTA";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { JobPostingHeroProps } from "@/types/hero/secondary-hero.types";
import { MapPin } from "lucide-react";
import { SecondaryHeroLine } from "@/lib/lines/secondary-hero-line.util";
import { useAnchorScroll } from "@/hooks/useAnchorScroll";

export function JobPostingHero(props: JobPostingHeroProps) {
  const { breadcrumbs, overline, title, scrollToCta, subtitle } = props;
  const { scrollToSection } = useAnchorScroll();

  return (
    <section className="bg-ayala-blue border-ac-white w-full border-b pt-[64px] lg:pt-[95px]">
      <div className="relative mx-auto w-full">
        <SecondaryHeroLine />

        {breadcrumbs && breadcrumbs.length > 0 && (
          <div className="relative z-1 mr-2 border-b border-white lg:mr-0 lg:ml-20">
            <Breadcrumbs breadcrumbs={breadcrumbs} />
          </div>
        )}

        <div className="relative">
          <div className="flex flex-col items-center justify-center px-4 pt-16 pb-10 text-center lg:px-10 lg:pb-[116px]">
            <div className="flex w-full max-w-[785px] flex-col gap-6 lg:items-center">
              <div className="flex w-full flex-col gap-6 lg:items-center">
                <Overline text={overline} />
                <h1 className="lg:desktop-heading-m mobile-heading-m text-ac-white w-full text-left lg:text-center">
                  {title}
                </h1>
              </div>

              <div className="flex flex-col-reverse gap-5 lg:flex-row lg:items-center">
                {scrollToCta && (
                  <CTA
                    label={scrollToCta.label}
                    variant="secondary"
                    className="w-fit"
                    onClick={() => scrollToSection(scrollToCta.sectionId)}
                  />
                )}
                <p className="flex gap-2">
                  <MapPin className="text-ac-white" strokeWidth={1} />
                  <span className="text-ac-white universal-button-l">
                    {subtitle}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
