"use client";

import gsap from "gsap";
import { cn } from "../utils";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { useScrollLine } from "@/hooks/useScrollLine";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { LeftCurvedLineProps } from "@/types/utils/lines.types";

gsap.registerPlugin(ScrollTrigger);

export function LeftCurvedLine({
  className = "",
  variant = "light",
}: LeftCurvedLineProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const glowPathRef = useRef<SVGPathElement>(null);
  const { lineRef: mobileLineRef, glowRef: mobileGlowRef } =
    useScrollLine(sectionRef);

  useGSAP(
    () => {
      const path = pathRef.current;
      const glowPath = glowPathRef.current;
      const trigger = sectionRef.current;

      if (!path || !glowPath || !trigger) return;

      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length}`;
      glowPath.style.strokeDasharray = `${length}`;
      glowPath.style.strokeDashoffset = `${length}`;

      gsap.to([path, glowPath], {
        strokeDashoffset: 0,
        duration: 2.6,
        ease: "power1.in",
        scrollTrigger: {
          trigger,
          start: "top 80%",
          end: "bottom -20%",
          toggleActions: "play none none none",
        },
      });
    },
    { dependencies: [] }
  );

  return (
    <div ref={sectionRef} className="pointer-events-none absolute inset-0">
      <div
        className={cn(
          "top-0 left-0 xl:ml-20 lg:ml-10 hidden lg:absolute lg:block z-1",
          className
        )}
      >
        <svg
          width="121"
          height="1761"
          viewBox="0.5 0 121 1761"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          overflow="visible"
        >
          <defs>
            <linearGradient id="glowGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFA700" />
              <stop offset="100%" stopColor="#FFA700" />
            </linearGradient>
            <filter id="lineGlow" x="-75%" y="-75%" width="250%" height="250%">
              <feGaussianBlur
                in="SourceGraphic"
                stdDeviation="6"
                result="blur1"
              />
              <feGaussianBlur
                in="SourceGraphic"
                stdDeviation="12"
                result="blur2"
              />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            d="M0.5 0V147C0.5 174.614 22.8858 197 50.5 197H70.5C98.1142 197 120.5 219.386 120.5 247V612C120.5 639.614 98.1142 662 70.5 662H50.5C22.8858 662 0.5 684.386 0.5 712V1761"
            stroke={variant === "light" ? "white" : "#10173b"}
            strokeWidth="1"
          />
          <path
            ref={glowPathRef}
            d="M0.5 0V147C0.5 174.614 22.8858 197 50.5 197H70.5C98.1142 197 120.5 219.386 120.5 247V612C120.5 639.614 98.1142 662 70.5 662H50.5C22.8858 662 0.5 684.386 0.5 712V1761"
            stroke="#FFA700"
            strokeWidth="3"
            fill="none"
            filter="url(#lineGlow)"
            opacity="0.5"
          />
          <path
            ref={pathRef}
            d="M0.5 0V147C0.5 174.614 22.8858 197 50.5 197H70.5C98.1142 197 120.5 219.386 120.5 247V612C120.5 639.614 98.1142 662 70.5 662H50.5C22.8858 662 0.5 684.386 0.5 712V1761"
            stroke="url(#glowGradient)"
            strokeWidth="3"
            fill="none"
          />
        </svg>
      </div>
      {/* MOBILE LINE */}
      <div
        ref={mobileLineRef}
        className={cn(
          "absolute top-0 right-0 z-3 mr-2 h-full w-0 border-l lg:hidden",
          className
        )}
      >
        <div
          ref={mobileGlowRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 w-[3px] -translate-x-1/2"
          style={{
            background: "#FFA700",
            boxShadow: "0 4px 15px 2px rgba(255, 217, 102, 0.5)",
          }}
        />
      </div>
    </div>
  );
}
