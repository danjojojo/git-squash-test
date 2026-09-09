"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { View } from "@/components/layout/View";
import { displayDate } from "@/lib/timezone.util";
import { resolveMediaFormatUrl } from "@/lib/url.util";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { Overline } from "@/components/shared/Overline";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { SecondaryHeroProps } from "@/types/hero/secondary-hero.types";
import { VerticalLine } from "@/lib/lines/vertical-line-util";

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
      <View className="relative mx-auto w-full">
        <VerticalLine />

        <div className="relative lg:pl-10 xl:pl-20">
          <div className="relative mx-auto flex flex-col-reverse text-left lg:flex-row">
            <div className="flex w-full flex-1 flex-col">
              {breadcrumbs && breadcrumbs.length > 0 && (
                <div className="relative z-1 mr-2 w-full border-b border-white lg:mr-0">
                  <Breadcrumbs breadcrumbs={breadcrumbs} />
                </div>
              )}
              <GSAPFade
                flow="fade-to-top"
                stagger={0.3}
                className="flex h-full min-h-[350px] max-w-[570px] flex-col justify-center px-4 py-10 lg:h-full lg:items-center lg:p-10"
              >
                <div className="flex w-full flex-col gap-6">
                  <Overline text={overline} className="fade-to-top" />
                  <h1 className="fade-to-top lg:desktop-heading-s mobile-heading-s text-ac-white w-full">
                    {title}
                  </h1>
                </div>

                {subtitle && (
                  <p className="desktop-label-s text-ac-white fade-to-top">
                    {displayDate(subtitle)}
                  </p>
                )}
              </GSAPFade>
            </div>

            {featuredImage && (
              <GSAPFade flow="fade-to-top" delay={0.2} className="relative z-3">
                <Image
                  src={resolveMediaFormatUrl(featuredImage, "large")}
                  alt={title || "Story"}
                  width={670}
                  height={553}
                  className="border-ac-white fade-to-top h-[281px] w-full border object-cover lg:h-[553px] lg:w-[500px] xl:w-[710px]"
                />
              </GSAPFade>
            )}
          </div>
        </div>
      </View>
    </section>
  );
}
