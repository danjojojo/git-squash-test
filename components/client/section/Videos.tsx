"use client";

import { View } from "@/components/layout/View";
import { Video } from "@/components/shared/Video";
import useEmblaCarousel from "embla-carousel-react";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { Overline } from "@/components/shared/Overline";
import { useSlideCarousel } from "@/hooks/useSlideCarousel";
import { VerticalLine } from "@/lib/lines/vertical-line-util";
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";
import type { VideoCarouselSectionProps } from "@/types/sections/videos.types";

export function Videos({ data }: VideoCarouselSectionProps) {
  const { text, videos } = data;
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    dragFree: false,
  });

  const { prevBtnDisabled, nextBtnDisabled, handlePrev, handleNext } =
    useSlideCarousel(emblaApi);

  return (
    <section className="bg-ayala-blue relative w-full overflow-hidden">
      <View className="relative mx-auto flex w-full flex-col items-center gap-16 py-20">
        {/* Header */}
        <VerticalLine />
        <GSAPFade flow="fade-to-top">
          {text && (
            <div className="fade-to-top relative z-3 flex flex-col items-center gap-6 text-center lg:max-w-[690px] xl:max-w-[900px]">
              <Overline text={text.overline} />
              <h2 className="mobile-heading-m lg:desktop-heading-m text-ac-white">
                {text.title}
              </h2>
            </div>
          )}
        </GSAPFade>

        {/* Carousel + Nav */}
        <GSAPFade flow="fade-to-top">
          {videos && videos.length > 0 && (
            <View className="video-carousel-overlay fade-to-top relative z-3 flex w-full flex-col items-center gap-6">
              <div
                className="w-screen overflow-hidden lg:w-full"
                ref={emblaRef}
              >
                <div className="embla__container">
                  {videos.map((item, index) => {
                    if (!item) return null;
                    const { video, text: cardText } = item;

                    return (
                      <div
                        key={index}
                        className="mr-6 w-[min(898px,calc(100vw-4rem))] flex-none"
                      >
                        <div className="flex flex-col items-center justify-center gap-4">
                          <Video
                            url={video.url}
                            thumbnail={item?.thumbnail}
                            altText={cardText?.title}
                          />

                          {/* Card text */}
                          {cardText && (
                            <div className="flex flex-col gap-4 text-center">
                              <p className="mobile-label-s lg:desktop-label-s text-ac-white">
                                {cardText.title}
                              </p>
                              <p className="universal-body-m text-ac-white/80">
                                {cardText.subtitle}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Navigation buttons */}
              {videos.length > 1 && (
                <div className="flex items-center gap-6">
                  <button
                    type="button"
                    onClick={handlePrev}
                    disabled={prevBtnDisabled}
                    aria-label="Previous video"
                    className="border-ac-white flex size-12 cursor-pointer items-center justify-center rounded-full border transition-colors hover:bg-white/10"
                  >
                    <ArrowLeftIcon
                      size={32}
                      weight="thin"
                      className="text-ac-white"
                      aria-hidden
                    />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={nextBtnDisabled}
                    aria-label="Next video"
                    className="border-ac-white flex size-12 cursor-pointer items-center justify-center rounded-full border transition-colors hover:bg-white/10"
                  >
                    <ArrowRightIcon
                      size={32}
                      weight="thin"
                      className="text-ac-white"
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
