"use client";

import { resolveMediaUrl } from "@/lib/url.util";
import { View } from "@/components/layout/View";
import useEmblaCarousel from "embla-carousel-react";
import { useVideoPlayer } from "@/hooks/useVideoPlayer";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { Overline } from "@/components/shared/Overline";
import { useVideoCarousel } from "@/hooks/useVideoCarousel";
import { ArrowLeftIcon, ArrowRightIcon, PlayIcon } from "@phosphor-icons/react";
import type { VideoCarouselSectionProps } from "@/types/sections/videos.types";

export function Videos({ data }: VideoCarouselSectionProps) {
  const { text, videos } = data;
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const { prevBtnDisabled, nextBtnDisabled, handlePrev, handleNext } =
    useVideoCarousel(emblaApi);

  const { setVideoRef, play, pauseAll, isPlaying } = useVideoPlayer();

  return (
    <section className="bg-ayala-blue relative w-full overflow-hidden py-20">
      <div className="mx-auto flex w-full flex-col items-center gap-16">
        {/* Header */}
        <GSAPFade flow="fade-to-top">
          {text && (
            <div className="fade-to-top flex flex-col items-center gap-6 text-center">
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
            <View className="fade-to-top flex w-full flex-col items-center gap-6">
              <div className="w-full overflow-hidden" ref={emblaRef}>
                <div
                  className="embla__container"
                  onScrollCapture={() => {
                    if (!document.fullscreenElement) pauseAll();
                  }}
                >
                  {videos.map((item, index) => {
                    if (!item) return null;
                    const { video, text: cardText } = item;
                    const videoUrl = resolveMediaUrl(video.url);
                    const playing = isPlaying(index);

                    return (
                      <div
                        key={index}
                        className="mr-6 w-[min(898px,calc(100vw-4rem))] flex-none"
                      >
                        <div className="flex flex-col items-center justify-center gap-4">
                          {/* Thumbnail / Video */}
                          <div className="relative aspect-video w-full">
                            <video
                              ref={setVideoRef(index)}
                              src={videoUrl}
                              className="size-full object-cover"
                              preload="metadata"
                              controls={playing}
                              onEnded={() => pauseAll()}
                              playsInline
                            />
                            {/* Overlay + play button — hidden while playing */}
                            {!playing && (
                              <>
                                <div className="bg-deep-blue/20 pointer-events-none absolute inset-0" />
                                <button
                                  type="button"
                                  onClick={() => {
                                    pauseAll();
                                    play(index);
                                  }}
                                  aria-label={`Play video: ${cardText?.title ?? ""}`}
                                  className="bg-ac-white absolute top-1/2 left-1/2 flex size-[70px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full transition-transform hover:scale-110"
                                >
                                  <PlayIcon
                                    weight="fill"
                                    size={24}
                                    className="fill-ayala-blue text-ayala-blue translate-x-0.5"
                                    aria-hidden
                                  />
                                </button>
                              </>
                            )}
                          </div>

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
                <div className="flex items-center gap-2">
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
      </div>
    </section>
  );
}
