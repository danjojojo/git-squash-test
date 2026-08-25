"use client";

import { useEffect, useRef } from "react";
import AutoScroll from "embla-carousel-auto-scroll";
import useEmblaCarousel from "embla-carousel-react";

export function useEmblaMarquee() {
  const resizeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastWidthRef = useRef<number>(0);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    AutoScroll({ defaultInteraction: false }),
  ]);

  useEffect(() => {
    if (lastWidthRef.current === 0) {
      lastWidthRef.current = window.innerWidth;
    }
    emblaApi?.plugins()?.autoScroll?.play();
  }, [emblaApi]);

  useEffect(() => {
    const handleResize = () => {
      if (resizeTimeoutRef.current) {
        clearTimeout(resizeTimeoutRef.current);
      }

      resizeTimeoutRef.current = setTimeout(() => {
        const currentWidth = window.innerWidth;
        if (Math.abs(currentWidth - lastWidthRef.current) > 10) {
          lastWidthRef.current = currentWidth;
          emblaApi?.reInit();
        }
        emblaApi?.plugins()?.autoScroll?.play();
      }, 500);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      if (resizeTimeoutRef.current) {
        clearTimeout(resizeTimeoutRef.current);
      }
    };
  }, [emblaApi]);

  useEffect(() => {
    const handleScroll = () => {
      emblaApi?.plugins()?.autoScroll?.play();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [emblaApi]);

  return { emblaRef, emblaApi };
}
