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
  const hasAnimated = useRef<boolean>(false);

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
      const node = container.current;
      if (!node) return;

      const animationProps = getFlowAnimations(offsetY, offsetX)[flow];

      const elements = Array.from(
        node.querySelectorAll<HTMLElement>(`.${flow}:not([data-faded])`)
      );
      if (elements.length === 0) return;

      elements.forEach((el) => el.setAttribute("data-faded", "true"));

      const isLoadMore = hasAnimated.current;

      gsap.from(elements, {
        ...animationProps,
        opacity: disableFade ? undefined : 0,
        duration: 0.8,
        ease: "power2.out",
        stagger: isLoadMore ? 0.05 : stagger,
        delay: isLoadMore ? 0 : delay,
        scrollTrigger: triggerOnMount
          ? undefined
          : {
              trigger: node,
              start,
              toggleActions: "play none none none",
            },
      });

      node.classList.remove("opacity-0");

      hasAnimated.current = true;
      ScrollTrigger.refresh();

      return () => {
        elements.forEach((el) => el.removeAttribute("data-faded"));
        hasAnimated.current = false;
      };
    },
    { scope: container, dependencies: [children] }
  );

  return (
    <div ref={container} className={cn(className, "opacity-0")}>
      {children}
    </div>
  );
}
