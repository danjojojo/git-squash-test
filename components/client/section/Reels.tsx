"use client";

import "swiper/css";
import { A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { cn } from "@/lib/utils";
import { useReels } from "@/hooks/useReels";
import { View } from "@/components/layout/View";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { toEmbedUrl } from "@/lib/embeds/embeds.util";
import { Overline } from "@/components/shared/Overline";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { ReelModal } from "@/components/client/reels/ReelModal";
import { ReelSlide } from "@/components/client/reels/ReelSlide";
import type { ReelsClientProps } from "@/types/sections/reels.types";
import { PlatformTabs } from "@/components/client/reels/PlatformTabs";

export function Reels({ text, reels }: ReelsClientProps) {
  const {
    modalReel,
    isModalLoading,
    setIsModalLoading,
    handleSwiper,
    handlePrev,
    handleNext,
    handleSlideChange,
    handlePlayClick,
    activeReels,
    canGoPrev,
    canGoNext,
    handleCloseModal,
  } = useReels({
    reels,
  });

  return (
    <>
      <section className="bg-ayala-blue relative w-full overflow-hidden py-16 lg:py-24">
        {/* Max width is 1440px intentionally to show 4 slides */}
        <View className="mx-auto flex w-full !max-w-[1440px] flex-col items-center justify-center gap-10 pl-4 lg:gap-16 lg:px-10">
          {/* Header */}
          <GSAPFade flow="fade-to-top">
            <div className="fade-to-top flex flex-col items-center gap-6 pr-4 lg:px-0">
              <Overline text={text?.overline} />
              <h2 className="mobile-heading-m lg:desktop-heading-m text-ac-white max-w-[900px] text-center">
                {text?.title}
              </h2>
            </div>
          </GSAPFade>

          {/* Platform social buttons */}
          <GSAPFade flow="fade-to-top">
            <PlatformTabs />
          </GSAPFade>

          {/* Swiper carousel */}
          <GSAPFade flow="fade-to-top" className="w-full" stagger={0.1}>
            {activeReels.length > 0 ? (
              <Swiper
                modules={[A11y]}
                slidesPerView="auto"
                spaceBetween={20}
                className="!w-full"
                onSwiper={handleSwiper}
                onSlideChange={handleSlideChange}
              >
                {activeReels.map((reel, index) => {
                  if (!reel) return null;
                  return (
                    <SwiperSlide
                      key={`${reel.platform}-${index}`}
                      style={{ width: 325 }}
                    >
                      <ReelSlide
                        reel={reel}
                        onPlayClick={handlePlayClick}
                        toEmbedUrl={toEmbedUrl}
                        className="fade-to-top"
                      />
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            ) : null}
          </GSAPFade>

          {/* Navigation */}
          {activeReels.length > 0 && (
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={handlePrev}
                disabled={!canGoPrev}
                aria-label="Previous reel"
                className={cn(
                  "flex size-12 cursor-pointer items-center justify-center rounded-full border transition-colors hover:bg-white/10",
                  !canGoPrev
                    ? "border-light-gray text-light-gray"
                    : "text-ac-white border-ac-white"
                )}
              >
                <ArrowLeft size={32} strokeWidth={1} aria-hidden />
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={!canGoNext}
                aria-label="Next reel"
                className={cn(
                  "flex size-12 cursor-pointer items-center justify-center rounded-full border transition-colors hover:bg-white/10",
                  !canGoNext
                    ? "border-light-gray text-light-gray"
                    : "text-ac-white border-ac-white"
                )}
              >
                <ArrowRight size={32} strokeWidth={1} aria-hidden />
              </button>
            </div>
          )}
        </View>
      </section>

      {/* Modal */}
      {modalReel && (
        <ReelModal
          url={modalReel.url}
          title={modalReel.title}
          html={modalReel.html}
          isLoading={isModalLoading}
          onLoadEnd={() => setIsModalLoading(false)}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
}
