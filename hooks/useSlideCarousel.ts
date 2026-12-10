"use client";
import { useCallback, useSyncExternalStore } from "react";
import type { EmblaCarouselType } from "embla-carousel";

export function useSlideCarousel(emblaApi: EmblaCarouselType | undefined) {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      if (!emblaApi) return () => {};

      emblaApi.on("reinit", onStoreChange).on("select", onStoreChange);
      return () => {
        emblaApi.off("reinit", onStoreChange).off("select", onStoreChange);
      };
    },
    [emblaApi]
  );

  const prevBtnDisabled = useSyncExternalStore(
    subscribe,
    () => !emblaApi?.canGoToPrev(),
    () => true
  );
  const nextBtnDisabled = useSyncExternalStore(
    subscribe,
    () => !emblaApi?.canGoToNext(),
    () => true
  );

  const handlePrev = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.goToPrev();
  }, [emblaApi]);

  const handleNext = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.goToNext();
  }, [emblaApi]);

  return {
    handlePrev,
    handleNext,
    prevBtnDisabled,
    nextBtnDisabled,
  };
}
