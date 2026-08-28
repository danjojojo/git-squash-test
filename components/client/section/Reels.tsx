"use client";

import "swiper/css";
import { A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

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
import { LeftCurvedLine } from "@/lib/lines/left-curved-line.util";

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
    handleCloseModal,
  } = useReels({
    reels,
  });

  return (
    <>
      <section className="bg-ayala-blue relative w-full overflow-hidden">
        <View className="relative mx-auto flex w-full flex-col items-center justify-center gap-10 py-16 lg:gap-16 lg:py-24">
          <LeftCurvedLine />
          {/* Header */}
          <GSAPFade flow="fade-to-top">
            <div className="fade-to-top flex flex-col items-center gap-6 pr-4 lg:max-w-[690px] lg:px-0 xl:max-w-[900px]">
              <Overline text={text?.overline} />
              <h2 className="mobile-heading-m lg:desktop-heading-m text-ac-white text-center">
                {text?.title}
              </h2>
            </div>
          </GSAPFade>

          {/* Platform social buttons */}
          <GSAPFade flow="fade-to-top">
            <PlatformTabs />
          </GSAPFade>

          {/* Swiper carousel */}
          <GSAPFade
            flow="fade-to-top"
            className="relative z-3 w-full pl-4 xl:pl-0"
            stagger={0.1}
          >
            {activeReels.length > 0 ? (
              <Swiper
                modules={[A11y]}
                slidesPerView="auto"
                spaceBetween="24px"
                breakpoints={{
                  1024: {
                    spaceBetween: "20px",
                  },
                }}
                className="!w-full lg:max-w-[1024px] xl:max-w-[1360px]"
                onSwiper={handleSwiper}
                onSlideChange={handleSlideChange}
                rewind
              >
                {activeReels.map((reel, index) => {
                  if (!reel) return null;
                  return (
                    <SwiperSlide
                      key={`${reel.platform}-${index}`}
                      className="!w-auto last:pr-4 xl:last:pr-0"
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
                aria-label="Previous reel"
                className="text-ac-white border-ac-white flex size-12 cursor-pointer items-center justify-center rounded-full border transition-colors hover:bg-white/10"
              >
                <ArrowLeft size={32} strokeWidth={1} aria-hidden />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next reel"
                className="text-ac-white border-ac-white flex size-12 cursor-pointer items-center justify-center rounded-full border transition-colors hover:bg-white/10"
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
