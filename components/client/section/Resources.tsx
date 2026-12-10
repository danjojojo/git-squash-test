"use client";

import "swiper/css";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  FileTextIcon,
  ArrowLineDownIcon,
} from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { A11y } from "swiper/modules";
import { View } from "@/components/layout/View";
import { resolveMediaUrl } from "@/lib/url.util";
import { Swiper, SwiperSlide } from "swiper/react";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { useDownloadFile } from "@/hooks/useDownloadFile";
import { useResourcesCarousel } from "@/hooks/useResourcesCarousel";
import type { ResourcesProps } from "@/types/sections/resources.types";

export function Resources({ data }: ResourcesProps) {
  const { resources } = data;
  const { handleSwiper, handlePrev, handleNext } = useResourcesCarousel();
  const { downloadFile, isDownloading } = useDownloadFile();

  if (!resources?.length) return null;

  return (
    <GSAPFade flow="fade-to-top" stagger={0.2} delay={0.1} className="w-full">
      <View className="relative z-3 mx-auto flex w-full flex-col items-center gap-5 pb-10 pl-4 md:pl-4 lg:gap-20 lg:pt-0 lg:pb-20 xl:px-0 [@media(max-width:1300px)]:pl-4">
        <Swiper
          modules={[A11y]}
          slidesPerView="auto"
          onSwiper={handleSwiper}
          className={cn(
            resources.length === 1 && "!w-fit",
            resources.length === 2 && "w-full [@media(min-width:574px)]:!w-fit",
            "w-full !max-w-[1360px]"
          )}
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
                className="!w-auto last:!pr-4 xl:last:!pr-0 [@media(max-width:1300px)]:last:!pr-4"
              >
                <div
                  className="group border-light-gray bg-ac-white fade-to-top flex h-[361px] w-[269px] cursor-pointer flex-col justify-between border p-6 lg:h-[300px] lg:w-[440px]"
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
                      className="border-ayala-blue text-ayala-blue group-hover:bg-ayala-blue group-hover:text-ac-white focus:bg-ayala-blue focus:text-ac-white ml-auto flex h-[48px] min-w-[48px] cursor-pointer items-center justify-center rounded-full border"
                      onClick={(event) => {
                        event.stopPropagation();
                        downloadFile(fileUrl);
                      }}
                      disabled={isDownloading}
                      aria-label={`Download ${title}`}
                    >
                      <ArrowLineDownIcon
                        aria-hidden
                        className="size-8"
                        weight="thin"
                      />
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
              aria-label="Previous resource"
              className={cn(
                resources.length === 2 &&
                  "flex [@media(min-width:574px)]:hidden",
                resources.length === 3 &&
                  "flex [@media(min-width:1301px)]:hidden",
                "text-ayala-blue border-ayala-blue flex size-12 cursor-pointer items-center justify-center rounded-full border transition-colors hover:bg-white/10"
              )}
            >
              <ArrowLeftIcon size={32} weight="thin" aria-hidden />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next resource"
              className={cn(
                resources.length === 2 &&
                  "flex [@media(min-width:574px)]:hidden",
                resources.length === 3 &&
                  "flex [@media(min-width:1301px)]:hidden",
                "text-ayala-blue border-ayala-blue flex size-12 cursor-pointer items-center justify-center rounded-full border transition-colors hover:bg-white/10"
              )}
            >
              <ArrowRightIcon size={32} weight="thin" aria-hidden />
            </button>
          </div>
        )}
      </View>
    </GSAPFade>
  );
}
