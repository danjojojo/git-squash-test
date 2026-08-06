"use client";

import Image from "next/image";
import { Overline } from "@/components/shared/Overline";
import { CTA } from "@/components/shared/CTA";
import { resolveMediaUrl, resolveLinkUrl } from "@/lib/url.util";
import type { FixedImageTextBlockProps } from "@/types/blocks/fixed-image-text.types";
import { SecondaryHeroLine } from "@/lib/lines/secondary-hero-line.util";

export function FixedImageText({ data }: FixedImageTextBlockProps) {
  const { text, cta, featuredImage } = data;

  return (
    <section className="bg-ac-white relative w-full">
      <SecondaryHeroLine className="border-deep-blue z-1" />
      <div className="relative z-3 mx-auto flex max-w-[1440px] flex-col gap-10 px-4 py-10 lg:flex-row lg:items-center lg:justify-between lg:px-0 lg:py-20">
        {/* Image */}
        <div className="relative h-[258px] w-full shrink-0 lg:h-[431px] lg:w-[574px]">
          <Image
            src={resolveMediaUrl(featuredImage.url)}
            alt={featuredImage.alternativeText ?? ""}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 46vw"
          />
        </div>

        {/* Text block */}
        <div className="flex flex-col gap-6 lg:max-w-[669px]">
          {text && (
            <>
              {text.overline && (
                <Overline text={text.overline} variant="dark" />
              )}
              {text.title && (
                <h2 className="mobile-heading-s lg:desktop-heading-s text-deep-blue">
                  {text.title}
                </h2>
              )}
              {text.subtitle && (
                <p className="mobile-label-s lg:desktop-label-s text-charcoal-gray">
                  {text.subtitle}
                </p>
              )}
            </>
          )}

          {cta && (
            <div>
              <CTA
                as="link"
                href={resolveLinkUrl(cta.link)}
                label={cta.label}
                variant="primary"
                newTab={cta.link.newTab}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
