"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y } from "swiper/modules";
import { Overline } from "@/components/shared/Overline";
import { ReelModal } from "@/components/client/reels/ReelModal";
import { ReelSlide } from "@/components/client/reels/ReelSlide";
import { PlatformTabs } from "@/components/client/reels/PlatformTabs";
import { useReels } from "@/hooks/useReels";
import type { ReelsClientProps } from "@/types/sections/reels.types";
import { toEmbedUrl } from "@/lib/embeds/embeds.util";
import { cn } from "@/lib/utils";

import "swiper/css";

export function Reels({
  text,
  facebookReels,
  instagramReels,
  tiktokReels,
}: ReelsClientProps) {
  const {
    activePlatform,
    setActivePlatform,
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
    facebookReels,
    instagramReels,
    tiktokReels,
  });

  return (
    <>
      <section className="bg-ayala-blue relative w-full overflow-hidden py-16 lg:py-24">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-center gap-10 pl-4 lg:gap-16 lg:px-10">
          {/* Header */}
          {text && (
            <div className="flex flex-col items-center gap-6 pr-4 lg:px-0">
              <Overline text={text.overline} />
              <h2 className="mobile-heading-m lg:desktop-heading-m text-ac-white max-w-[900px] text-center">
                {text.title}
              </h2>
            </div>
          )}

          {/* Platform tabs */}
          <PlatformTabs
            activePlatform={activePlatform}
            onPlatformChange={setActivePlatform}
            facebookReels={facebookReels}
            instagramReels={instagramReels}
            tiktokReels={tiktokReels}
          />

          {/* Swiper carousel */}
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
                    key={`${activePlatform}-${index}`}
                    style={{ width: 325 }}
                  >
                    <ReelSlide
                      reel={reel}
                      platform={activePlatform}
                      onPlayClick={handlePlayClick}
                      toEmbedUrl={toEmbedUrl}
                    />
                  </SwiperSlide>
                );
              })}
            </Swiper>
          ) : null}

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
        </div>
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
