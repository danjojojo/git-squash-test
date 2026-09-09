"use client";

import Image from "next/image";
import { CTA } from "@/components/shared/CTA";
import { View } from "@/components/layout/View";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { Overline } from "@/components/shared/Overline";
import { VerticalLine } from "@/lib/lines/vertical-line-util";
import { resolveMediaFormatUrl, resolveLinkUrl } from "@/lib/url.util";
import type { FixedImageTextBlockProps } from "@/types/blocks/fixed-image-text.types";

export function FixedImageText({ data }: FixedImageTextBlockProps) {
  const { text, cta, featuredImage } = data;

  return (
    <section className="bg-ac-white relative w-full">
      <View className="relative z-3 mx-auto flex flex-col gap-10 px-4 py-10 lg:flex-row lg:items-center lg:justify-between lg:px-10 lg:py-20">
        <VerticalLine className="border-deep-blue z-1" />
        {/* Image */}
        <GSAPFade
          flow="fade-to-top"
          className="relative z-3 h-[258px] w-full shrink-0 lg:h-[431px] lg:w-[574px]"
        >
          <Image
            src={resolveMediaFormatUrl(featuredImage, 'medium')}
            alt={featuredImage.alternativeText ?? ""}
            fill
            className="fade-to-top object-cover"
            sizes="(max-width: 1024px) 100vw, 46vw"
          />
        </GSAPFade>

        {/* Text block */}
        <GSAPFade
          flow="fade-to-top"
          stagger={0.2}
          className="relative z-3 flex flex-col gap-6 w-full lg:max-w-[669px]"
        >
          {text && (
            <>
              {text.overline && (
                <Overline text={text.overline} variant="dark" />
              )}
              {text.title && (
                <h2 className="mobile-heading-s lg:desktop-heading-s text-deep-blue fade-to-top">
                  {text.title}
                </h2>
              )}
              {text.subtitle && (
                <p className="mobile-label-s lg:desktop-label-s text-charcoal-gray fade-to-top">
                  {text.subtitle}
                </p>
              )}
            </>
          )}

          {cta && (
            <CTA
              as="link"
              href={resolveLinkUrl(cta.link)}
              label={cta.label}
              variant="primary"
              newTab={cta.link.newTab}
              className="fade-to-top w-fit"
            />
          )}
        </GSAPFade>
      </View>
    </section>
  );
}
