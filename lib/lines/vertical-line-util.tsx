"use client";

import { cn } from "../utils";
import { useRef } from "react";
import { useScrollLine } from "@/hooks/useScrollLine";
import type { LineProps } from "@/types/utils/lines.types";

export function VerticalLine({
  className = "border-ac-white",
  hideMobileLine = false,
}: LineProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { lineRef: desktopLineRef, glowRef: desktopGlowRef } =
    useScrollLine(sectionRef);
  const { lineRef: mobileLineRef, glowRef: mobileGlowRef } =
    useScrollLine(sectionRef);

  return (
    <div ref={sectionRef} className="pointer-events-none absolute inset-0">
      <div
        ref={desktopLineRef}
        className={cn(
          "absolute top-0 z-3 xl:ml-20 lg:ml-10 hidden h-full w-0 border-r lg:left-0 lg:block",
          className
        )}
      >
        <div
          ref={desktopGlowRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 w-[3px] -translate-x-1/2"
          style={{
            background: "#FFA700",
            boxShadow: "0 4px 15px 2px rgba(255, 217, 102, 0.5)",
          }}
        />
      </div>
      {/* MOBILE LINE */}
      <div
        ref={mobileLineRef}
        className={cn(
          hideMobileLine ? "hidden" : "lg:hidden",
          "absolute right-0 z-3 mr-2 h-full w-0 border-l",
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
