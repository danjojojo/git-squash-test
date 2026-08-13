"use client";
import { View } from "@/components/layout/View";
import { AnimatedNumber } from "@/components/shared/AnimatedNumber";
import { GSAPFade } from "@/components/shared/GSAPFade";
import type { StatisticsProps } from "@/types/blocks/statistics.types";

export function Statistics({ statistics }: Partial<StatisticsProps["data"]>) {
  return (
    <GSAPFade
      flow="fade-to-top"
      delay={0.5}
      stagger={0.2}
      disableFade
      offsetY={200}
    >
      <View className="fade-to-top mx-auto flex flex-col flex-wrap lg:flex-row">
        {statistics &&
          statistics.length > 0 &&
          statistics.map((stat, index) => {
            return (
              <div
                className="border-ac-white/75 fade-to-top flex h-[210px] w-full flex-col gap-4 border px-4 pb-6 lg:h-[400px] lg:min-w-[360px] lg:flex-1 lg:px-6"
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
      </View>
    </GSAPFade>
  );
}
