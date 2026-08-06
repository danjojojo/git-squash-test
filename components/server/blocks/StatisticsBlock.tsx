import type { StatisticsProps } from "@/types/blocks/statistics.types";
import { cn } from "@/lib/utils";
import { AnimatedNumber } from "@/components/shared/AnimatedNumber";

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
    <section className={cn(getBgColor(), "w-full")}>
      <div className="mx-auto flex max-w-[1440px] flex-col flex-wrap lg:flex-row">
        {statistics &&
          statistics.length > 0 &&
          statistics.map((stat, index) => {
            return (
              <div
                className="border-ac-white/75 flex h-[210px] w-full flex-col gap-4 border px-4 pb-6 lg:h-[400px] lg:max-w-[360px] lg:flex-1 lg:px-6"
                key={index}
              >
                <div className="mt-auto flex flex-row lg:mt-0 lg:pt-[120px]">
                  {stat?.value && (
                    <AnimatedNumber
                      data={stat.value}
                      className="lg:desktop-heading-m mobile-heading-m text-ac-white"
                    />
                  )}
                </div>
                <p className="lg:desktop-label-s mobile-label-s text-ac-white line-clamp-4">
                  {stat?.caption}
                </p>
              </div>
            );
          })}
      </div>
    </section>
  );
}
