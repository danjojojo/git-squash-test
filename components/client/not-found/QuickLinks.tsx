"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import type {
  QuickLinksItem,
  QuickLinksProps,
} from "@/types/sections/quick-links.types";
import { resolveMediaFormatUrl, resolveMediaUrl } from "@/lib/url.util";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { Overline } from "@/components/shared/Overline";
import { QuickLinkRow } from "@/components/client/not-found/QuickLinkRow";

export function QuickLinks({ data }: QuickLinksProps) {
  if (!data) return null;

  const safePages = (data.pages?.filter(Boolean) ?? []) as QuickLinksItem[];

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
              <GSAPFade
                flow="fade-to-top"
                stagger={0.2}
                className="flex flex-col gap-6 text-center lg:text-left"
              >
                <Overline
                  text={data.text.overline}
                  className="fade-to-top flex w-full justify-center text-center lg:justify-start"
                />
                <h2 className="desktop-heading-m text-ac-white max-lg:mobile-heading-s fade-to-top">
                  {data.text.title}
                </h2>
              </GSAPFade>
            )}

            {safePages.length > 0 && (
              <GSAPFade
                flow="fade-to-top"
                stagger={0.2}
                className="mt-2 flex flex-col"
              >
                {safePages.map((item, index) => (
                  <QuickLinkRow
                    key={item.page?.slug ?? index}
                    item={item}
                    className={cn(index === 0 && "border-none", "fade-to-top")}
                  />
                ))}
              </GSAPFade>
            )}
          </div>
        </div>

        {/* ── Image block ── */}
        {data.featuredImage?.url && (
          <div className="relative order-2 h-[476px] w-full lg:order-1 lg:h-full lg:w-1/2">
            <Image
              src={resolveMediaFormatUrl(data.featuredImage, "medium")}
              alt={data.featuredImage?.alternativeText ?? "Featured Image"}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              loading="eager"
            />
          </div>
        )}
      </div>
    </section>
  );
}
