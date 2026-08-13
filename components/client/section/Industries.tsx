"use client";

import { CTA } from "@/components/shared/CTA";
import { Overline } from "@/components/shared/Overline";
import type { IndustriesProps } from "@/types/sections/industries.types";
import Image from "next/image";
import Link from "next/link";
import { resolveMediaUrl } from "@/lib/url.util";
import { ArrowRight } from "lucide-react";
import { View } from "@/components/layout/View";
import { getCtaHref } from "@/lib/route.util";
import { useGlobal } from "@/contexts/global.context";
import { GSAPFade } from "@/components/shared/GSAPFade";

export function Industries({ data }: IndustriesProps) {
  const { siteSettings } = useGlobal();
  const { text, cta, industries } = data;
  const ctaHref = getCtaHref(cta);

  return (
    <View className="mx-auto flex flex-col items-center justify-center gap-6 px-4 py-10 lg:gap-16 lg:px-10 lg:py-20">
      <GSAPFade flow="fade-to-top">
        <div className="fade-to-top flex max-w-[900px] flex-col items-center justify-center gap-6">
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
          className="flex h-full w-full flex-row flex-wrap items-center justify-center gap-5"
        >
          {industries.map((industry, index) => {
            if (!industry) return null;
            const { slug, featuredImage, title } = industry;
            return (
              <Link
                href={`/${siteSettings?.industriesRoute?.slug}/${slug}`}
                className="group bg-ac-white fade-to-top flex h-full w-full max-w-[311px] flex-col gap-2 border p-4 lg:h-[254px] lg:max-w-[324.75px] lg:p-6"
                key={index}
              >
                <div className="bg-light-blue text-ayala-blue relative flex size-[88px] min-h-[88px] items-center justify-center rounded-full">
                  {featuredImage?.url && (
                    <Image
                      src={resolveMediaUrl(featuredImage.url)}
                      alt={title}
                      fill
                      className="overflow-hidden rounded-full object-cover"
                    />
                  )}
                </div>
                <div className="flex h-full flex-col justify-between lg:flex-row">
                  <div className="flex max-w-[328px] flex-col gap-6">
                    <p className="lg:heading-xxs mobile-heading-xxs text-deep-blue line-clamp-2 lg:line-clamp-3">
                      {title}
                    </p>
                  </div>
                  <button className="border-ayala-blue text-ayala-blue group-hover:bg-ayala-blue group-hover:text-ac-white mt-auto ml-auto flex h-[48px] min-w-[48px] cursor-pointer items-center justify-center rounded-full border">
                    <ArrowRight className="size-8" strokeWidth={1} />
                  </button>
                </div>
              </Link>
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
