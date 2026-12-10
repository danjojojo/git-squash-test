"use client";

import { RefObject, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Animates an orange glow element vertically along a border line
 * driven by scroll progress through the given trigger element.
 *
 * @param triggerRef - ref to the section/container that drives the scroll
 * @param mode - "onScroll" (default) for scroll-driven animation, "play" for auto-play
 * @returns lineRef   - attach to the line wrapper div
 * @returns glowRef   - attach to the glow indicator div inside the line
 *
 * @example
 * const footerRef = useRef<HTMLElement>(null);
 * const { lineRef, glowRef } = useScrollLine(footerRef);
 *
 * <footer ref={footerRef}>
 *   <div ref={lineRef} className="... relative">
 *     <div ref={glowRef} className="pointer-events-none absolute ..." />
 *   </div>
 * </footer>
 */
export function useScrollLine(triggerRef: RefObject<HTMLElement | null>) {
  const lineRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const line = lineRef.current;
      const glow = glowRef.current;
      const trigger = triggerRef.current;

      if (!line || !glow || !trigger) return;

      gsap.fromTo(
        glow,
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: "top",
          duration: 1.6,
          ease: "power1.in",
          scrollTrigger: {
            trigger,
            start: "top 80%",
            end: "bottom -20%",
            toggleActions: "play none none none",
          },
        }
      );
    },
    { dependencies: [] }
  );

  return { lineRef, glowRef };
}
