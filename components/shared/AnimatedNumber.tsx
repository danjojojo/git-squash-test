"use client";

import { useEffect, useState } from "react";
import { useInView } from "@/hooks/useInView";
import NumberFlow, { continuous } from "@number-flow/react";
import type { AnimatedNumber } from "@/types/shared/animated-number.types";

export function AnimatedNumber({ data, className }: AnimatedNumber) {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 1 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      if (isInView) setDisplayValue(data.number as number);
    });
    return () => cancelAnimationFrame(raf);
  }, [isInView, data.number]);

  if (!data) return null;

  return (
    <div ref={ref}>
      <NumberFlow
        plugins={[continuous]}
        value={displayValue}
        prefix={data.prefix ?? ""}
        suffix={data.suffix ?? "+"}
        willChange
        format={{
          notation:
            displayValue.toString().length > 6 ? "compact" : "standard",
        }}
        className={className}
        opacityTiming={{ duration: 800, easing: "ease-out" }}
      />
    </div>
  );
}
