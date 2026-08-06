"use client";

import { Overline } from "@/components/shared/Overline";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { SecondaryHeroProps } from "@/types/hero/secondary-hero.types";
import { SecondaryHeroLine } from "@/lib/lines/secondary-hero-line.util";
import { displayDate } from "@/lib/timezone.util";
import Image from "next/image";
import { resolveMediaUrl } from "@/lib/url.util";
import { cn } from "@/lib/utils";

export function ServiceIndustryHero(props: SecondaryHeroProps) {
  const { breadcrumbs, overline, title, subtitle, featuredImage, variant } =
    props;

  const getBgColor = () => {
    if (!variant) return "bg-ayala-blue";
    switch (variant) {
      case "deep-blue":
        return "bg-deep-blue";
      case "dark-blue":
        return "bg-dark-blue";
      case "blue":
      default:
        return "bg-ayala-blue";
    }
  };

  return (
    <section
      className={cn(
        getBgColor(),
        "border-ac-white relative w-full border-b pt-[64px] lg:pt-[95px]"
      )}
    >
      <div className="relative mx-auto w-full">
        <SecondaryHeroLine />

        <div className="relative lg:pl-20">
          <div className="relative mx-auto flex flex-col-reverse text-left lg:flex-row">
            <div className="flex w-full flex-1 flex-col">
              {breadcrumbs && breadcrumbs.length > 0 && (
                <div className="relative z-1 mr-2 w-full border-b border-white lg:mr-0">
                  <Breadcrumbs breadcrumbs={breadcrumbs} />
                </div>
              )}
              <div className="flex h-full flex-col justify-center px-4 py-10 lg:items-center lg:p-10 lg:h-full min-h-[350px] max-w-[570px]">
                <div className="flex w-full flex-col gap-6">
                  <Overline text={overline} />
                  <h1 className="lg:desktop-heading-s mobile-heading-s text-ac-white w-full">
                    {title}
                  </h1>
                </div>

                {subtitle && (
                  <p className="desktop-label-s text-ac-white">
                    {displayDate(subtitle)}
                  </p>
                )}
              </div>
            </div>

            {featuredImage && (
              <div className="relative z-3">
                <Image
                  src={resolveMediaUrl(featuredImage.url)}
                  alt={title || "Story"}
                  width={670}
                  height={553}
                  className="border-ac-white h-[281px] w-full border object-cover lg:h-[553px] lg:max-w-[710px]"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
