"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { resolveMediaFormatUrl } from "@/lib/url.util";
import { useEmblaMarquee } from "@/hooks/useEmblaMarquee";
import type { GalleryProps } from "@/types/blocks/gallery-marquee.types";

export function GalleryMarquee({ slides }: GalleryProps) {
  const { emblaRef } = useEmblaMarquee();

  if (!slides) return null;

  return (
    <div className="pointer-events-none relative z-3 w-full overflow-hidden py-16">
      <div className="w-screen max-w-[1440px]" ref={emblaRef}>
        <div className="flex flex-row">
          {[...slides, ...slides].map((slide, index) => (
            <div
              className={cn(
                (index + 1) % 2 !== 0 ? "max-w-[163px]" : "max-w-[253px]",
                "mr-6 flex w-full flex-col lg:max-w-[322px]"
              )}
              key={index}
            >
              {slide?.image?.url && (
                <Image
                  src={resolveMediaFormatUrl(slide.image, 'medium')}
                  alt={slide.title}
                  width={322}
                  height={(index + 1) % 2 !== 0 ? 483 : 215}
                  className={cn(
                    (index + 1) % 2 !== 0
                      ? "h-[245px] min-w-[163px] lg:h-[483px]"
                      : "h-[169px] min-w-[253px] lg:h-[215px]",
                    "object-cover lg:min-w-[322px]"
                  )}
                />
              )}
              <div className="flex flex-col gap-4 pt-4">
                <p className="text-ac-white lg:desktop-label-s mobile-label-s">
                  {slide?.title}
                </p>
                <p className="text-ac-white universal-body-m break-all">
                  {slide?.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
