import { cn } from "@/lib/utils";
import { Statistics } from "@/components/client/blocks/Statistics";
import type { StatisticsBlockProps } from "@/types/blocks/statistics.types";

export function StatisticsBlock({
  data,
  enableLightTrail = false,
  variant = "blue",
}: StatisticsBlockProps) {
  if (!data) return null;

  const { statistics } = data;

  if (!statistics) return null;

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
      <Statistics data={data} enableLightTrail={enableLightTrail} />
    </section>
  );
}
