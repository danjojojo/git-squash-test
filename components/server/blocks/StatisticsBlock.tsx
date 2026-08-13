import type { StatisticsProps } from "@/types/blocks/statistics.types";
import { cn } from "@/lib/utils";
import { AnimatedNumber } from "@/components/shared/AnimatedNumber";
import { Statistics } from "@/components/client/blocks/Statistics";

export function StatisticsBlock({ data, variant = "blue" }: StatisticsProps) {
  if (!data) return null;

  const { statistics } = data;

  const getBgColor = () => {
    if (!variant) return "bg-ayala-blue";
    switch (variant) {
      case "deep-blue":
        return "bg-deep-blue";
      case "blue":
      default:
        return "bg-ayala-blue";
    }
  };

  return (
    <section className={cn(getBgColor(), "w-full overflow-hidden")}>
      <Statistics statistics={statistics} />
    </section>
  );
}
