"use client";

import { gsap } from "gsap";
import { cn } from "@/lib/utils";
import { useGSAP } from "@gsap/react";
import { useRef, useLayoutEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { GSAPFadeProps } from "@/types/shared/gsap-fade.types";

gsap.registerPlugin(ScrollTrigger);

const getFlowAnimations = (offsetY: number, offsetX: number) => ({
  "fade-to-top": { y: offsetY },
  "fade-to-bottom": { y: -offsetY },
  "fade-to-left": { x: offsetX },
  "fade-to-right": { x: -offsetX },
});

export function GSAPFade(props: GSAPFadeProps) {
  const {
    children,
    delay = 0,
    stagger = 0.5,
    flow,
    disableFade = false,
    triggerOnMount = false,
    className,
    start = "top 85%",
  } = props;

  const offsetY = "offsetY" in props ? (props.offsetY ?? 40) : 40;
  const offsetX = "offsetX" in props ? (props.offsetX ?? 40) : 40;

  const container = useRef<HTMLDivElement>(null);

  // Refresh ScrollTrigger when layout changes (e.g., when sibling sections are filtered out)
  useLayoutEffect(() => {
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, [children]);

  // Ensure ScrollTrigger refreshes when the component mounts
  useLayoutEffect(() => {
    return () => {
      ScrollTrigger.refresh();
    };
  }, []);

  useGSAP(
    () => {
      if (!container.current) return;

      const flowAnimations = getFlowAnimations(offsetY, offsetX);
      const animationProps = flowAnimations[flow];

      const elements = container.current.querySelectorAll(`.${flow}`);
      if (elements.length === 0) return;

      // Remove opacity-0 class from container when animation starts
      const removeOpacityClass = () => {
        container.current?.classList.remove("opacity-0");
      };

      gsap.from(elements, {
        ...animationProps,
        opacity: disableFade ? undefined : 0,
        duration: 0.8,
        ease: "power2.out",
        stagger,
        delay,
        onStart: removeOpacityClass,
        scrollTrigger: triggerOnMount
          ? undefined
          : {
              trigger: container.current,
              start: start,
              toggleActions: "play none none none",
            },
      });

      // Refresh ScrollTrigger to recalculate positions after animation setup
      ScrollTrigger.refresh();
    },
    { scope: container }
  );

  return (
    <div ref={container} className={cn(className, 'opacity-0')}>
      {children}
    </div>
  );
}
