import { useRef } from "react";
import { useScrollLine } from "@/hooks/useScrollLine";
import type { LineProps } from "@/types/utils/lines.types";

export function PrimaryHeroLine({ className = "border-ac-white" }: LineProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { lineRef: desktopLineRef, glowRef: desktopGlowRef } =
    useScrollLine(sectionRef);
  const { lineRef: mobileLineRef, glowRef: mobileGlowRef } =
    useScrollLine(sectionRef);

  return (
    <div ref={sectionRef} className={`flex ${className}`}>
      <div
        ref={desktopLineRef}
        className="border-ac-white relative left-1/2 z-3 hidden h-full w-0 -translate-x-1/2 border-x lg:block lg:min-h-[140px]"
      >
        <div
          ref={desktopGlowRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 w-[3px] -translate-x-1/2"
          style={{
            background: "linear-gradient(to bottom, #FF7B00, #FFA700)",
            boxShadow: "0 4px 15px 2px rgba(255, 217, 102, 0.5)",
          }}
        />
      </div>
      {/* MOBILE LINE */}
      <div
        ref={mobileLineRef}
        className={`${className} absolute right-0 z-3 mr-2 h-full w-0 border-l lg:hidden`}
      >
        <div
          ref={mobileGlowRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 w-[3px] -translate-x-1/2"
          style={{
            background: "linear-gradient(to bottom, #FF7B00, #FFA700)",
            boxShadow: "0 4px 15px 2px rgba(255, 217, 102, 0.5)",
          }}
        />
      </div>
    </div>
  );
}
