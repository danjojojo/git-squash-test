"use client";
import { useCallback, useRef } from "react";
import type { Swiper as SwiperType } from "swiper";

export function useTestimonialCarousel() {
  const swiperRef = useRef<SwiperType | null>(null);

  const handleSwiper = useCallback((swiper: SwiperType) => {
    swiperRef.current = swiper;
  }, []);

  const handlePrev = useCallback(() => {
    swiperRef.current?.slidePrev();
  }, []);

  const handleNext = useCallback(() => {
    swiperRef.current?.slideNext();
  }, []);

  return { handleSwiper, handlePrev, handleNext };
}
