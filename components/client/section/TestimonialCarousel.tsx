"use client";
import "swiper/css";
import { A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import Image from "next/image";
import { View } from "@/components/layout/View";
import { resolveMediaFormatUrl } from "@/lib/url.util";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";
import { useTestimonialCarousel } from "@/hooks/useTestimonialCarousel";
import type { TestimonialCarouselSectionProps } from "@/types/sections/testimonial-carousel.types";

export function TestimonialCarousel({ data }: TestimonialCarouselSectionProps) {
  const { testimonials } = data;
  const { handleSwiper, handlePrev, handleNext } = useTestimonialCarousel();

  if (!testimonials?.length) return null;

  return (
    <section className="bg-dark-blue w-full py-10 lg:py-20">
      <GSAPFade flow="fade-to-top" delay={0.2}>
        <View className="fade-to-top mx-auto flex w-full flex-col items-center gap-6 px-4 lg:px-[155px]">
          <Swiper
            modules={[A11y]}
            loop={testimonials.length > 1}
            onSwiper={handleSwiper}
            className="w-full"
          >
            {testimonials.map((testimonial, index) => {
              if (!testimonial) return null;
              const { testimony, name, company, role, profilePicture } =
                testimonial;
              const imageUrl = resolveMediaFormatUrl(profilePicture, 'small');

              return (
                <SwiperSlide key={index}>
                  <div className="flex flex-col items-center gap-10 text-center">
                    {/* Quote icon */}
                    <Image
                      src="/quote.svg"
                      alt=""
                      width={40}
                      height={40}
                      aria-hidden
                    />

                    {/* Quote text */}
                    <p className="mobile-heading-xs lg:desktop-heading-xs text-ac-white max-w-[1131px]">
                      &ldquo;{testimony}&rdquo;
                    </p>

                    {/* Author info */}
                    <div className="flex items-center gap-4">
                      <div className="relative size-20 shrink-0 overflow-hidden rounded-full">
                        <Image
                          src={imageUrl}
                          alt={profilePicture.alternativeText ?? name}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </div>
                      <div className="flex flex-col items-start gap-1 text-left">
                        <p className="mobile-label-s lg:desktop-label-s text-ac-white">
                          {name}
                        </p>
                        <p className="universal-body-m text-neutral-orange">
                          {company}
                        </p>
                        {role && (
                          <p className="universal-body-s text-[#a0aabf]">
                            {role}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>

          {/* Navigation */}
          {testimonials.length > 1 && (
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="border-ac-white flex size-12 cursor-pointer items-center justify-center rounded-full border transition-colors hover:bg-white/10"
              >
                <ArrowLeftIcon
                  weight="thin"
                  size={32}
                  className="text-ac-white"
                  aria-hidden
                />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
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
      </GSAPFade>
    </section>
  );
}
