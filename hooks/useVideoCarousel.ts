"use client";
import { useCallback, useState, useEffect } from "react";
import type { EmblaCarouselType } from "embla-carousel";

export function useVideoCarousel(emblaApi: EmblaCarouselType | undefined) {
  const [prevBtnDisabled, setPrevBtnDisabled] = useState(true);
  const [nextBtnDisabled, setNextBtnDisabled] = useState(true);

  const handlePrev = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.goToPrev();
  }, [emblaApi]);

  const handleNext = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.goToNext();
  }, [emblaApi]);

  const onSelect = useCallback((emblaApi: EmblaCarouselType | null) => {
    setPrevBtnDisabled(!emblaApi?.canGoToPrev());
    setNextBtnDisabled(!emblaApi?.canGoToNext());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;

    onSelect(emblaApi);
    emblaApi.on("reinit", onSelect).on("select", onSelect);
  }, [emblaApi, onSelect]);

  return {
    handlePrev,
    handleNext,
    prevBtnDisabled,
    nextBtnDisabled,
  };
}
