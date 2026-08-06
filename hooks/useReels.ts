"use client";

import { useState, useCallback, useRef } from "react";
import type { ReelItem, ReelPlatform } from "@/types/sections/reels.types";

interface UseReelsProps {
  facebookReels: ReelItem[];
  instagramReels: ReelItem[];
  tiktokReels: ReelItem[];
}

export function useReels({
  facebookReels,
  instagramReels,
  tiktokReels,
}: UseReelsProps) {
  const [activePlatform, setActivePlatform] = useState<ReelPlatform>(
    facebookReels.length > 0
      ? "facebook"
      : instagramReels.length
        ? "instagram"
        : "tiktok"
  );

  const [modalReel, setModalReel] = useState<ReelItem | null>(null);
  const [isModalLoading, setIsModalLoading] = useState(false);
  const lastModalTimeRef = useRef<number>(0);
  const swiperRef = useRef<any>(null);
  const [canGoPrev, setCanGoPrev] = useState(false);
  const [canGoNext, setCanGoNext] = useState(true);

  const handleSwiper = useCallback((swiper: any) => {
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
    // Prevent opening modal if less than 300ms since last click
    if (now - lastModalTimeRef.current < 300) {
      return;
    }
    lastModalTimeRef.current = now;
    setIsModalLoading(true);
    setModalReel(reel);
  }, []);

  const getReels = useCallback(
    (platform: ReelPlatform) => {
      switch (platform) {
        case "facebook":
          return facebookReels;
        case "instagram":
          return instagramReels;
        case "tiktok":
          return tiktokReels;
      }
    },
    [facebookReels, instagramReels, tiktokReels]
  );

  const activeReels = getReels(activePlatform);

  const handleCloseModal = () => {
    setModalReel(null);
    setIsModalLoading(false);
  };

  return {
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
  };
}
