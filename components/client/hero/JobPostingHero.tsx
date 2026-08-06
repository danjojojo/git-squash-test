"use client";

import { Overline } from "@/components/shared/Overline";
import { CTA } from "@/components/shared/CTA";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { SecondaryHeroProps } from "@/types/hero/secondary-hero.types";
import { MapPin } from "lucide-react";
import { SecondaryHeroLine } from "@/lib/lines/secondary-hero-line.util";

export function JobPostingHero(props: SecondaryHeroProps) {
  const { breadcrumbs, overline, title, cta, subtitle } = props;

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
                {cta && (
                  <CTA
                    as="link"
                    label={cta.label}
                    variant="secondary"
                    newTab={cta.link.newTab}
                    type="Page"
                    href={`/${cta.link.redirectionType === "Page" ? cta.link.page?.slug : cta.link.url || "#"}`}
                    className="w-fit"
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
