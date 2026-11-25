"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { View } from "@/components/layout/View";
import useEmblaCarousel from "embla-carousel-react";
import { resolveMediaFormatUrl } from "@/lib/url.util";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { Overline } from "@/components/shared/Overline";
import { useSlideCarousel } from "@/hooks/useSlideCarousel";
import { VerticalLine } from "@/lib/lines/vertical-line-util";
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";
import type { ImageSlidesProps } from "@/types/sections/image-slides.types";

export function ImageSlides({ data }: ImageSlidesProps) {
  const { text, imageSlides } = data;
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    dragFree: false,
  });

  const { prevBtnDisabled, nextBtnDisabled, handlePrev, handleNext } =
    useSlideCarousel(emblaApi);

  return (
    <section className="bg-ac-white relative w-full overflow-hidden">
      <View className="relative mx-auto flex w-full flex-col items-center gap-16 py-20">
        {/* Header */}
        <VerticalLine className="border-deep-blue" />
        <GSAPFade flow="fade-to-top">
          {text && (
            <div className="fade-to-top relative z-3 flex flex-col items-center gap-6 text-center lg:max-w-[690px] xl:max-w-[900px]">
              <Overline text={text.overline} variant="dark" />
              <h2 className="mobile-heading-m lg:desktop-heading-m text-deep-blue">
                {text.title}
              </h2>
            </div>
          )}
        </GSAPFade>

        {/* Carousel + Nav */}
        <GSAPFade flow="fade-to-top">
          {imageSlides && imageSlides.length > 0 && (
            <View className="video-carousel-overlay fade-to-top relative z-3 flex w-full flex-col items-center gap-6">
              <div
                className="w-screen overflow-hidden lg:w-full"
                ref={emblaRef}
              >
                <div className="embla__container">
                  {imageSlides.map((item, index) => {
                    if (!item) return null;
                    const { image, title, caption } = item;

                    return (
                      <div
                        key={index}
                        className="mr-6 w-[min(898px,calc(100vw-4rem))] flex-none"
                      >
                        <div className="flex flex-col items-center justify-center gap-4">
                          <div className="relative aspect-video w-full">
                            <Image
                              src={resolveMediaFormatUrl(image, "large")}
                              alt={
                                image.alternativeText ??
                                title ??
                                `image-${index}`
                              }
                              fill
                              className={cn(
                                "size-full",
                                item.imageFit === "contain"
                                  ? "object-contain"
                                  : "object-cover"
                              )}
                              sizes="(min-width: 1024px) 898px, calc(100vw - 4rem)"
                            />
                          </div>

                          <div className="flex flex-col gap-4 text-center">
                            {title && (
                              <p className="mobile-label-s lg:desktop-label-s text-deep-blue">
                                {title}
                              </p>
                            )}
                            {caption && (
                              <p className="universal-body-m text-deep-blue/80 mx-auto whitespace-pre-line md:w-[40%] lg:w-[40%]">
                                {caption}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Navigation buttons */}
              {imageSlides.length > 1 && (
                <div className="flex items-center gap-6">
                  <button
                    type="button"
                    onClick={handlePrev}
                    disabled={prevBtnDisabled}
                    aria-label="Previous video"
                    className="border-deep-blue flex size-12 cursor-pointer items-center justify-center rounded-full border transition-colors hover:bg-white/10"
                  >
                    <ArrowLeftIcon
                      size={32}
                      weight="thin"
                      className="text-deep-blue"
                      aria-hidden
                    />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={nextBtnDisabled}
                    aria-label="Next video"
                    className="border-deep-blue flex size-12 cursor-pointer items-center justify-center rounded-full border transition-colors hover:bg-white/10"
                  >
                    <ArrowRightIcon
                      size={32}
                      weight="thin"
                      className="text-deep-blue"
                      aria-hidden
                    />
                  </button>
                </div>
              )}
            </View>
          )}
        </GSAPFade>
      </View>
    </section>
  );
}
