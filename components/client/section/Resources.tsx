"use client";

import "swiper/css";
import { A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  FileTextIcon,
  ArrowLineDownIcon,
} from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { resolveMediaUrl } from "@/lib/url.util";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { useDownloadFile } from "@/hooks/useDownloadFile";
import { useResourcesCarousel } from "@/hooks/useResourcesCarousel";
import type { ResourcesProps } from "@/types/sections/resources.types";

export function Resources({ data }: ResourcesProps) {
  const { resources } = data;
  const { handleSwiper, handlePrev, handleNext, canGoPrev, canGoNext } =
    useResourcesCarousel();

  const { downloadFile, isDownloading } = useDownloadFile();

  if (!resources?.length) return null;

  return (
    <GSAPFade flow="fade-to-top" stagger={0.2} delay={0.1} className="w-full">
      <div className="mx-auto flex w-full flex-col items-center gap-5 pb-10 pl-4 lg:max-w-[1440px] lg:gap-20 lg:px-10 lg:pt-0 lg:pb-20">
        <Swiper
          modules={[A11y]}
          slidesPerView="auto"
          onSwiper={handleSwiper}
          className="w-full"
          spaceBetween="20px"
          rewind
        >
          {resources.map((resource, index) => {
            if (!resource) return null;
            const { file, type, title } = resource;
            const fileUrl = resolveMediaUrl(file.url);

            return (
              <SwiperSlide
                key={index}
                className="!w-auto last:!pr-4 lg:last:!pr-0"
              >
                <div
                  className="group border-light-gray fade-to-top flex h-[361px] w-[269px] cursor-pointer flex-col justify-between border p-6 lg:h-[300px] lg:w-[440px]"
                  onClick={() => downloadFile(fileUrl)}
                >
                  <div className="bg-light-blue text-ayala-blue flex size-[88px] items-center justify-center rounded-full">
                    <FileTextIcon className="size-10" weight="thin" />
                  </div>
                  <div className="flex flex-col justify-between lg:flex-row">
                    <div className="flex max-w-[328px] flex-col gap-6">
                      <p className="universal-overline text-dark-gray">
                        {type.replace("_", " ")}
                      </p>
                      <p className="lg:desktop-label-s mobile-label-s text-deep-blue h-[87px]">
                        {title}
                      </p>
                    </div>
                    <button
                      className="border-ayala-blue text-ayala-blue group-hover:bg-ayala-blue group-hover:text-ac-white ml-auto flex h-[48px] min-w-[48px] items-center justify-center rounded-full border"
                      onClick={() => downloadFile(fileUrl)}
                      disabled={isDownloading}
                    >
                      <ArrowLineDownIcon className="size-8" weight="thin" />
                    </button>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>

        {/* Navigation */}
        {resources.length > 1 && (
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={handlePrev}
              disabled={!canGoPrev}
              aria-label="Previous resource"
              className={cn(
                "flex size-12 cursor-pointer items-center justify-center rounded-full border transition-colors hover:bg-white/10",
                !canGoPrev
                  ? "border-light-gray text-light-gray"
                  : "text-ayala-blue border-ayala-blue"
              )}
            >
              <ArrowLeftIcon size={32} weight="thin" aria-hidden />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next resource"
              className={cn(
                "text-ayala-blue border-ayala-blue flex size-12 cursor-pointer items-center justify-center rounded-full border transition-colors hover:bg-white/10"
              )}
            >
              <ArrowRightIcon size={32} weight="thin" aria-hidden />
            </button>
          </div>
        )}
      </div>
    </GSAPFade>
  );
}
