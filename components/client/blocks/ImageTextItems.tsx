"use client";

import Image from "next/image";
import { IconShape } from "@/lib/icons.util";
import { View } from "@/components/layout/View";
import { resolveMediaFormatUrl } from "@/lib/url.util";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { Overline } from "@/components/shared/Overline";
import type { ImageTextItemsSectionProps } from "@/types/blocks/image-text-items.types";

export function ImageTextItems({ data }: ImageTextItemsSectionProps) {
  const { text, featuredImage, items } = data;
  return (
    <View className="mx-auto flex flex-col md:flex-row lg:flex-row">
      {/* Featured image */}
      <GSAPFade
        flow="fade-to-top"
        className="relative h-[375px] w-full md:h-auto md:w-1/2 lg:aspect-auto lg:h-auto lg:w-1/2 lg:shrink-0 lg:max-w-[710px]"
      >
        <Image
          src={resolveMediaFormatUrl(featuredImage, 'large')}
          alt={featuredImage.alternativeText ?? ""}
          fill
          className="fade-to-top h-full object-cover"
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 45vw"
          loading="eager"
        />
      </GSAPFade>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-center gap-6 px-4 py-10 md:px-10 lg:px-10 lg:py-20">
        {text && (
          <GSAPFade
            flow="fade-to-top"
            stagger={0.2}
            className="flex flex-col gap-6"
          >
            <Overline
              text={text.overline}
              variant="dark"
              className="fade-to-top"
            />
            <h2 className="mobile-heading-xs lg:desktop-heading-xs text-deep-blue fade-to-top">
              {text.title}
            </h2>
          </GSAPFade>
        )}

        <GSAPFade flow="fade-to-top" stagger={0.2}>
          {items && items.length > 0 && (
            <ul className="flex flex-col">
              {items.map((item) => {
                if (!item) return null;
                return (
                  <li
                    key={item.id}
                    className="fade-to-top border-t-extra-light-gray border-t-1"
                  >
                    <div className="flex items-start gap-4 py-6">
                      <div className="bg-ayala-blue text-ac-white flex size-10 shrink-0 items-center justify-center rounded-full p-2">
                        <IconShape icon={item.icon} />
                      </div>

                      {item.text && (
                        <div className="flex flex-col gap-2">
                          <p className="mobile-label-s lg:desktop-label-s text-deep-blue">
                            {item.text.title}
                          </p>
                          <p className="universal-body-m text-charcoal-gray">
                            {item.text.subtitle}
                          </p>
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </GSAPFade>
      </div>
    </View>
  );
}
