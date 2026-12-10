"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y } from "swiper/modules";
import "swiper/css";

import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { CTA } from "@/components/shared/CTA";
import { View } from "@/components/layout/View";
import { resolveLinkUrl } from "@/lib/url.util";
import { useGlobal } from "@/contexts/global.context";
import { resolveMediaFormatUrl } from "@/lib/url.util";
import { Overline } from "@/components/shared/Overline";
import { VerticalLine } from "@/lib/lines/vertical-line-util";
import { useResourcesCarousel } from "@/hooks/useResourcesCarousel";
import type {
  RecirculationProps,
  ServiceItem,
  IndustryItem,
} from "@/types/sections/recirculation.types";

export function Recirculation({
  type,
  data,
  recirculation,
}: RecirculationProps) {
  const { handleSwiper, handlePrev, handleNext } = useResourcesCarousel();
  const { siteSettings } = useGlobal();

  const baseUrl = () => {
    switch (type) {
      case "Industries":
        return siteSettings?.industriesRoute?.slug;
      case "Services":
        return siteSettings?.servicesRoute?.slug;
      default:
        return null;
    }
  };

  return (
    <section className="w-full">
      <View className="relative mx-auto flex flex-col justify-center px-0 pt-10 pb-5 lg:items-center lg:gap-20 lg:py-20">
        <VerticalLine className="border-ac-white z-1" />
        <div className="flex flex-col items-start gap-6 px-4 lg:max-w-[690px] lg:items-center lg:px-10 xl:max-w-[900px]">
          <Overline text={data.text?.overline} variant="light" />
          <h2 className="text-ac-white lg:desktop-heading-m mobile-heading-m">
            {data.text?.title}
          </h2>
          <CTA
            as="link"
            href={resolveLinkUrl(data.cta?.link)}
            label={data.cta?.label || "View More"}
            variant="secondary"
            newTab={data.cta?.link.newTab}
            className="border-transparent"
          />
        </div>
        {recirculation && recirculation.length > 0 && (
          <div className="mx-auto flex w-full flex-col items-center gap-5 pt-16 pb-10 pl-4 md:pl-4 lg:gap-20 lg:px-0 lg:pt-0 lg:pb-20">
            <Swiper
              modules={[A11y]}
              slidesPerView="auto"
              onSwiper={handleSwiper}
              className={cn(
                type === "Industries"
                  ? "lg:!max-w-[1359px]"
                  : "lg:!max-w-[1360px]",
                "w-full"
              )}
              spaceBetween="20px"
              rewind
            >
              {recirculation.map((content, index) => {
                if (!content) return null;
                if (type === "Industries") {
                  const { title, slug, excerpt, featuredImage } =
                    content as IndustryItem;
                  return (
                    <SwiperSlide
                      key={index}
                      className="!w-auto last:!pr-4 lg:last:!pr-0"
                    >
                      <Link
                        href={`/${baseUrl()}/${slug}`}
                        className="group bg-ac-white flex h-[368px] w-[269px] flex-col gap-2 border p-6 lg:h-[254px] lg:w-[324.75px]"
                      >
                        <div className="bg-light-blue text-ayala-blue relative flex size-[88px] min-h-[88px] items-center justify-center rounded-full">
                          {featuredImage?.url && (
                            <Image
                              src={resolveMediaFormatUrl(
                                featuredImage,
                                "small"
                              )}
                              alt={title}
                              fill
                              className="overflow-hidden rounded-full object-cover"
                            />
                          )}
                        </div>
                        <div className="flex h-full flex-col justify-between lg:flex-row">
                          <div className="flex max-w-[328px] flex-col gap-6">
                            <p className="lg:heading-xxs mobile-heading-xxs text-deep-blue line-clamp-2">
                              {title}
                            </p>
                            <p className="universal-body-m text-charcoal-gray line-clamp-4 lg:hidden">
                              {excerpt}
                            </p>
                          </div>
                          <span
                            aria-label={`View ${title}`}
                            className="border-ayala-blue text-ayala-blue group-hover:bg-ayala-blue group-hover:text-ac-white group-focus:bg-ayala-blue group-focus:text-ac-white mt-auto ml-auto flex h-[48px] min-w-[48px] cursor-pointer items-center justify-center rounded-full border"
                          >
                            <ArrowRight
                              aria-hidden
                              className="size-8"
                              strokeWidth={1}
                            />
                          </span>
                        </div>
                      </Link>
                    </SwiperSlide>
                  );
                } else {
                  const { title, slug, questionOverline, featuredImage } =
                    content as ServiceItem;
                  return (
                    <SwiperSlide
                      key={index}
                      className="!w-auto last:!pr-4 lg:last:!pr-0"
                    >
                      <Link
                        href={`/${baseUrl()}/${slug}`}
                        className="bg-ac-white group relative flex h-[212px] w-[269px] flex-col lg:h-[438px] lg:w-[325px]"
                      >
                        <Image
                          src={resolveMediaFormatUrl(featuredImage, "small")}
                          alt={title}
                          height={183}
                          width={325}
                          className="h-[120px] w-full object-cover lg:h-[183px] lg:w-[325px]"
                        />
                        <div className="flex h-full flex-row justify-between px-4 py-4 lg:flex-col lg:pt-6">
                          <div className="flex max-w-[248px] flex-col lg:max-w-full lg:gap-4">
                            <p className="universal-overline text-dark-gray line-clamp-3 hidden text-[14px] lg:block lg:text-[16px]">
                              {questionOverline}
                            </p>
                            <p className="lg:desktop-label-l mobile-label-l text-deep-blue">
                              {title}
                            </p>
                          </div>
                          <span
                            aria-label={`View ${title}`}
                            className="border-ayala-blue text-ayala-blue group-hover:bg-ayala-blue group-hover:text-ac-white group-focus:bg-ayala-blue group-focus:text-ac-white ml-auto flex size-12 cursor-pointer items-center justify-center rounded-full border transition-colors"
                          >
                            <ArrowRight
                              aria-hidden
                              className="size-8 transition-colors"
                              strokeWidth={1}
                            />
                          </span>
                        </div>
                      </Link>
                    </SwiperSlide>
                  );
                }
              })}
            </Swiper>

            {/* Navigation */}
            {recirculation.length > 1 && (
              <div className="flex items-center gap-6">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous"
                  className="flex size-12 cursor-pointer items-center justify-center rounded-full border transition-colors hover:bg-white/10"
                >
                  <ArrowLeft size={32} strokeWidth={1} aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next"
                  className="flex size-12 cursor-pointer items-center justify-center rounded-full border transition-colors hover:bg-white/10"
                >
                  <ArrowRight size={32} strokeWidth={1} aria-hidden />
                </button>
              </div>
            )}
          </div>
        )}
      </View>
    </section>
  );
}
