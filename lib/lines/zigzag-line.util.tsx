"use client";

import gsap from "gsap";
import { cn } from "../utils";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { useScrollLine } from "@/hooks/useScrollLine";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ZigzagLineProps } from "@/types/utils/lines.types";

gsap.registerPlugin(ScrollTrigger);

export function ZigzagLine({
  className = "",
  variant = "light",
  hideMobileLine = false,
}: ZigzagLineProps) {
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
        duration: 5.6,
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
          className,
          "top-0 left-0 z-1 hidden w-full lg:absolute lg:ml-10 lg:block xl:ml-20"
        )}
      >
        <svg
          width="2921"
          height="1175"
          viewBox="0 0 2921 1175"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          overflow="visible"
        >
          <defs>
            <linearGradient
              id="zigzagGlowGradient"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#FFA700" />
              <stop offset="100%" stopColor="#FFA700" />
            </linearGradient>
            <filter
              id="zigzagLineGlow"
              x="-75%"
              y="-75%"
              width="250%"
              height="250%"
            >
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
            d="M0.5 0L0.5 626.118C0.5 653.732 22.8858 676.118 50.5 676.118H1225.78C1253.39 676.118 1275.78 698.504 1275.78 726.118V845.599C1275.78 873.213 1253.39 895.599 1225.78 895.599H50.5C22.8857 895.599 0.5 917.984 0.5 945.599V1124C0.5 1151.61 22.8858 1174 50.5 1174H2920.5"
            stroke={variant === "light" ? "white" : "#10173b"}
            strokeWidth="1"
          />
          <path
            ref={glowPathRef}
            d="M0.5 0L0.5 626.118C0.5 653.732 22.8858 676.118 50.5 676.118H1225.78C1253.39 676.118 1275.78 698.504 1275.78 726.118V845.599C1275.78 873.213 1253.39 895.599 1225.78 895.599H50.5C22.8857 895.599 0.5 917.984 0.5 945.599V1124C0.5 1151.61 22.8858 1174 50.5 1174H2920.5"
            stroke="#FFA700"
            strokeWidth="3"
            fill="none"
            filter="url(#zigzagLineGlow)"
            opacity="0.5"
          />
          <path
            ref={pathRef}
            d="M0.5 0L0.5 626.118C0.5 653.732 22.8858 676.118 50.5 676.118H1225.78C1253.39 676.118 1275.78 698.504 1275.78 726.118V845.599C1275.78 873.213 1253.39 895.599 1225.78 895.599H50.5C22.8857 895.599 0.5 917.984 0.5 945.599V1124C0.5 1151.61 22.8858 1174 50.5 1174H2920.5"
            stroke="url(#zigzagGlowGradient)"
            strokeWidth="3"
            fill="none"
          />
        </svg>
      </div>
      {/* MOBILE LINE */}
      {!hideMobileLine && (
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
      )}
    </div>
  );
}

// USE THIS FOR CENTERED LINE ACROSS CARDS
export function ZigzagMobileLine({
  className = "border-ac-white",
  variant = "light",
}: ZigzagLineProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { lineRef: mobileLineRef, glowRef: mobileGlowRef } =
    useScrollLine(sectionRef);

  return (
    <div ref={sectionRef} className="pointer-events-none absolute inset-0">
      {/* MOBILE LINE */}
      <div
        ref={mobileLineRef}
        className={cn(
          className,
          "absolute left-1/2 z-3 h-full w-0 -translate-x-1/2 border-l lg:hidden",
          variant === "light" ? "border-ac-white" : "border-deep-blue"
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
