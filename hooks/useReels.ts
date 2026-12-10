"use client";

import { useState, useCallback, useRef } from "react";
import type { Swiper as SwiperType } from "swiper";
import type { ReelItem } from "@/types/sections/reels.types";

interface UseReelsProps {
  reels: ReelItem[];
}

export function useReels({ reels }: UseReelsProps) {
  const [modalReel, setModalReel] = useState<ReelItem | null>(null);
  const [isModalLoading, setIsModalLoading] = useState(false);
  const lastModalTimeRef = useRef<number>(0);
  const swiperRef = useRef<SwiperType | null>(null);
  const [canGoPrev, setCanGoPrev] = useState(false);
  const [canGoNext, setCanGoNext] = useState(true);

  const handleSwiper = useCallback((swiper: SwiperType) => {
    swiperRef.current = swiper;
    setCanGoPrev(swiper.isBeginning === false);
    setCanGoNext(swiper.isEnd === false);
  }, []);

  const handlePrev = useCallback(() => {
    swiperRef.current?.slidePrev();
  }, []);

  const handleNext = useCallback(() => {
    swiperRef.current?.slideNext();
  }, []);

  const handleSlideChange = useCallback(() => {
    if (swiperRef.current) {
      setCanGoPrev(swiperRef.current.isBeginning === false);
      setCanGoNext(swiperRef.current.isEnd === false);
    }
  }, []);

  const handlePlayClick = useCallback((reel: ReelItem) => {
    const now = Date.now();
    if (now - lastModalTimeRef.current < 300) {
      return;
    }
    lastModalTimeRef.current = now;
    setIsModalLoading(true);
    setModalReel(reel);
  }, []);

  const restartSwiper = () => {
    const swiper = swiperRef.current;
    if (!swiper) return;

    swiper.disable();
    setTimeout(() => {
      swiper.enable();
    }, 300);
  };

  const handleCloseModal = () => {
    setModalReel(null);
    setIsModalLoading(false);
    restartSwiper();
  };

  return {
    modalReel,
    isModalLoading,
    setIsModalLoading,
    handleSwiper,
    handlePrev,
    handleNext,
    handleSlideChange,
    handlePlayClick,
    activeReels: reels,
    canGoPrev,
    canGoNext,
    handleCloseModal,
  };
}
