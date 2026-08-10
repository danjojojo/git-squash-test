import type { CaseStudiesProps } from "@/types/sections/case-studies.types";
import { resolveMediaUrl } from "@/lib/url.util";
import Image from "next/image";
import { Overline } from "@/components/shared/Overline";
import { getSiteSettings } from "@/services/global.service";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export async function CaseStudiesSection({ data }: CaseStudiesProps) {
  if (!data) return null;

  const siteSettings = await getSiteSettings();
  const { text, featuredImage, stories } = data;

  return (
    <section className="w-full">
      {/*
           Desktop: side-by-side — image on left, blue content on right
           Mobile: stacked — blue content on top, image below
         */}
      <div className="flex flex-col lg:h-[913px] lg:flex-row">
        {/* ── Blue content block ── */}
        <div className="bg-ayala-blue order-1 flex flex-col justify-between px-4 py-10 lg:order-2 lg:w-1/2 lg:py-[80px] lg:pr-[40px] lg:pl-[25px]">
          <div className="flex h-full flex-col gap-8 lg:justify-between lg:gap-10">
            {data.text && (
              <div className="flex flex-col gap-6 text-center lg:text-left">
                <Overline
                  text={text?.overline}
                  className="flex w-full justify-center text-center lg:justify-start"
                />
                <h2 className="desktop-heading-m text-ac-white max-lg:mobile-heading-s">
                  {text?.title}
                </h2>
              </div>
            )}

            {stories.length > 0 && (
              <div className="mt-2 flex flex-col">
                {stories.map((item, index) => (
                  <Link
                    key={index}
                    href={`/${siteSettings?.storiesRoute?.slug}/${item?.slug}`}
                    className={`border-ac-white focus-visible:ring-ac-white block outline-none not-first:border-t focus-visible:rounded focus-visible:ring-2`}
                  >
                    <div className="group flex items-center justify-between gap-4 py-4">
                      <span className="lg:desktop-label-s mobile-label-s text-ac-white max-lg:universal-button-l group-hover:text-light-blue transition-colors">
                        {item?.title}
                      </span>
                      <span className="border-ac-white group-hover:border-ac-white flex size-12 shrink-0 items-center justify-center rounded-full border transition-colors">
                        <ArrowRight
                          className="text-ac-white size-9"
                          strokeWidth={1}
                          aria-hidden
                        />
                      </span>
                    </div>
                  </Link>
                ))}
                {/* bottom border */}
                <div className="border-ac-white border-t" />
              </div>
            )}
          </div>
        </div>

        {/* ── Image block ── */}
        {resolveMediaUrl(featuredImage?.url) && (
          <div className="relative order-2 h-[476px] w-full lg:order-1 lg:h-full lg:w-1/2">
            <Link
              href={`/${siteSettings?.storiesRoute?.slug}/${stories[0]?.slug}`}
              className="bg-ac-white group absolute bottom-4 left-1/2 z-2 flex h-fit w-full max-w-[343px] -translate-x-1/2 flex-col gap-4 p-3 lg:left-4 lg:max-w-[440px] lg:-translate-x-0"
            >
              <h4 className="text-deep-blue lg:desktop-label-l mobile-label-l">
                {stories[0]?.title}
              </h4>
              <p className="universal-body-m text-charcoal-gray">
                {stories[0]?.excerpt}
              </p>
              <div className="w-full">
                <span className="border-ayala-blue text-ayala-blue group-hover:bg-ayala-blue group-hover:text-ac-white ml-auto flex size-12 shrink-0 items-center justify-center rounded-full border transition-colors">
                  <ArrowRight className="size-9" strokeWidth={1} aria-hidden />
                </span>
              </div>
            </Link>
            <Image
              src={resolveMediaUrl(featuredImage.url)}
              alt={featuredImage?.alternativeText ?? "Case Studies"}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="relative z-1 object-cover"
            />
          </div>
        )}
      </div>
    </section>
  );
}
