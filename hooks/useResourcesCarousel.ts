"use client";
import { useCallback, useRef, useState } from "react";
import type { Swiper as SwiperType } from "swiper";

export function useResourcesCarousel() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [canGoPrev, setCanGoPrev] = useState(false);
  const [canGoNext, setCanGoNext] = useState(false);

  const updateNavState = useCallback((swiper: SwiperType) => {
    setCanGoPrev(!swiper.isBeginning);
    setCanGoNext(!swiper.isEnd);
  }, []);

  const handleSwiper = useCallback(
    (swiper: SwiperType) => {
      swiperRef.current = swiper;
      updateNavState(swiper);

      swiper.on("slideChange", () => updateNavState(swiper));
      swiper.on("reachBeginning", () => updateNavState(swiper));
      swiper.on("reachEnd", () => updateNavState(swiper));
      swiper.on("fromEdge", () => updateNavState(swiper));
      swiper.on("update", () => updateNavState(swiper));
    },
    [updateNavState]
  );

  const handlePrev = useCallback(() => {
    swiperRef.current?.slidePrev();
  }, []);

  const handleNext = useCallback(() => {
    swiperRef.current?.slideNext();
  }, []);

  return { handleSwiper, handlePrev, handleNext, canGoPrev, canGoNext };
}
