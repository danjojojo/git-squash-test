"use client";

import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import Image from "next/image";
import { GalleryProps } from "@/types/blocks/gallery-marquee.types";
import { resolveMediaUrl } from "@/lib/url.util";
import { cn } from "@/lib/utils";
import { useEffect } from "react";

export function GalleryMarquee({ slides }: GalleryProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [AutoScroll()]);

  useEffect(() => {
    emblaApi?.plugins()?.autoScroll?.play();
  }, [emblaApi]);

  if (!slides) return null;

  return (
    <div className="pointer-events-none relative w-full overflow-hidden py-16">
      <div className="w-full max-w-[1440px]" ref={emblaRef}>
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
                  src={resolveMediaUrl(slide.image.url)}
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
