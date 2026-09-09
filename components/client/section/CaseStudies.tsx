"use client";

import Link from "next/link";
import Image from "next/image";
import { View } from "@/components/layout/View";
import { resolveMediaFormatUrl, resolveMediaUrl } from "@/lib/url.util";
import { useGlobal } from "@/contexts/global.context";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { Overline } from "@/components/shared/Overline";
import type { CaseStudiesProps } from "@/types/sections/case-studies.types";

export function CaseStudies({ data }: CaseStudiesProps) {
  const { siteSettings } = useGlobal();
  const { text, featuredImage, stories } = data;

  return (
    <View className="mx-auto flex flex-col lg:h-[913px] lg:flex-row">
      {/* ── Blue content block ── */}
      <div className="bg-ayala-blue order-1 flex flex-col justify-between px-4 py-10 lg:order-2 lg:w-1/2 lg:py-[80px] lg:pr-[40px] lg:pl-[25px]">
        <div className="flex h-full flex-col gap-8 lg:justify-between lg:gap-10">
          {data.text && (
            <GSAPFade
              flow="fade-to-top"
              className="flex flex-col gap-6 text-center lg:text-left"
            >
              <Overline
                text={text?.overline}
                className="fade-to-top flex w-full justify-center text-center lg:justify-start"
              />
              <h2 className="desktop-heading-m text-ac-white max-lg:mobile-heading-s fade-to-top">
                {text?.title}
              </h2>
            </GSAPFade>
          )}

          {stories.length > 0 && (
            <GSAPFade flow="fade-to-top" className="mt-2 flex flex-col">
              {stories.map((item, index) => (
                <Link
                  key={index}
                  href={`/${siteSettings?.storiesRoute?.slug}/${item?.slug}`}
                  className="border-ac-white focus-visible:ring-ac-white fade-to-top block outline-none not-first:border-t last:border-b focus-visible:rounded focus-visible:ring-2"
                >
                  <div className="group flex items-center justify-between gap-4 py-4">
                    <span className="lg:desktop-label-s mobile-label-s text-ac-white max-lg:universal-button-l group-hover:text-light-blue transition-colors">
                      {item?.title}
                    </span>
                    <span className="border-ac-white group-hover:border-ac-white flex size-12 shrink-0 items-center justify-center rounded-full border transition-colors">
                      <ArrowRightIcon
                        className="text-ac-white size-9"
                        weight="thin"
                        aria-hidden
                      />
                    </span>
                  </div>
                </Link>
              ))}
            </GSAPFade>
          )}
        </div>
      </div>

      {/* ── Image block ── */}
      {resolveMediaUrl(featuredImage?.url) && (
        <GSAPFade
          flow="fade-to-top"
          className="relative order-2 h-[476px] w-full lg:order-1 lg:h-full lg:w-1/2"
          delay={0.8}
        >
          <Link
            href={`/${siteSettings?.storiesRoute?.slug}/${stories[0]?.slug}`}
            className="bg-ac-white group fade-to-top absolute bottom-4 left-1/2 z-2 flex h-fit w-full max-w-[343px] -translate-x-1/2 flex-col gap-4 p-3 lg:left-4 lg:max-w-[440px] lg:-translate-x-0"
          >
            <h4 className="text-deep-blue lg:desktop-label-l mobile-label-l">
              {stories[0]?.title}
            </h4>
            <p className="universal-body-m text-charcoal-gray">
              {stories[0]?.excerpt}
            </p>
            <div className="w-full">
              <span className="border-ayala-blue text-ayala-blue group-hover:bg-ayala-blue group-hover:text-ac-white ml-auto flex size-12 shrink-0 items-center justify-center rounded-full border transition-colors">
                <ArrowRightIcon className="size-9" weight="thin" aria-hidden />
              </span>
            </div>
          </Link>
          <Image
            src={resolveMediaFormatUrl(featuredImage, 'medium')}
            alt={featuredImage?.alternativeText ?? "Case Studies"}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="relative z-1 object-cover"
          />
        </GSAPFade>
      )}
    </View>
  );
}
