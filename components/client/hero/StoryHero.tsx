"use client";

import Image from "next/image";
import { resolveMediaUrl } from "@/lib/url.util";
import { displayDate } from "@/lib/timezone.util";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { Overline } from "@/components/shared/Overline";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { SecondaryHeroLine } from "@/lib/lines/secondary-hero-line.util";
import type { SecondaryHeroProps } from "@/types/hero/secondary-hero.types";

export function StoryHero(props: SecondaryHeroProps) {
  const { breadcrumbs, overline, title, subtitle, featuredImage } = props;

  return (
    <section className="bg-ayala-blue border-ac-white relative w-full border-b pt-[64px] lg:pt-[95px]">
      <div className="relative mx-auto w-full">
        <SecondaryHeroLine />

        {breadcrumbs && breadcrumbs.length > 0 && (
          <div className="relative z-1 mr-2 border-b border-white lg:mr-0 lg:ml-20">
            <Breadcrumbs breadcrumbs={breadcrumbs} />
          </div>
        )}

        <div className="relative lg:pl-20">
          <GSAPFade
            flow="fade-to-top"
            stagger={0.2}
            className="mx-auto flex flex-col justify-between text-left lg:max-w-[1440px] lg:flex-row lg:pr-10"
          >
            <div className="flex w-full max-w-[570px] flex-col gap-6 px-4 pt-10 lg:p-10">
              <div className="flex w-full flex-col gap-6">
                <Overline text={overline} className="fade-to-top" />
                <h1 className="lg:desktop-heading-s mobile-heading-s text-ac-white fade-to-top w-full">
                  {title}
                </h1>
              </div>

              {subtitle && (
                <p className="desktop-label-s text-ac-white fade-to-top">
                  {displayDate(subtitle)}
                </p>
              )}
            </div>
            {featuredImage && (
              <div className="relative z-3 pt-10">
                <Image
                  src={resolveMediaUrl(featuredImage.url)}
                  alt={title || "Story"}
                  width={670}
                  height={377}
                  className="border-ac-white fade-to-top h-[211px] w-full border object-cover lg:h-[377px] lg:max-w-[670px]"
                />
              </div>
            )}
          </GSAPFade>
        </div>
      </div>
    </section>
  );
}
