"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { View } from "@/components/layout/View";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { MiddleLine } from "@/lib/lines/middle-line.util";
import { AnimatedNumber } from "@/components/shared/AnimatedNumber";
import type { StatisticsProps } from "@/types/blocks/statistics.types";

export function Statistics({ data, enableLightTrail }: StatisticsProps) {
  const { statistics } = data;
  return (
    <GSAPFade
      flow="fade-to-top"
      delay={0.5}
      stagger={0.2}
      disableFade
      offsetY={200}
      className="relative flex w-full justify-center"
    >
      {enableLightTrail && <MiddleLine className="h-full z-4" />}
      <View
        className={cn(
          "fade-to-top grid w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4  overflow-hidden z-3",
          enableLightTrail ? "mr-2 lg:mr-0" : ""
        )}
      >
        {statistics &&
          statistics.length > 0 &&
          statistics.map((stat, index) => {
            return (
              <div
                className="border-ac-white/75 fade-to-top flex h-[210px] flex-col gap-4 border px-4 pb-6 lg:h-[400px] lg:px-6 relative z-3"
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
        <div className="absolute bottom-[-50px] right-[-90px] h-[207px] lg:w-1/2 w-full z-1 lg:block hidden">
          <Image
            src="/visuals/light_trail.png"
            alt="Light trail"
            fill
            className="fade-to-top object-contain"
          />
        </div>
      </View>
      <div className="absolute bottom-[-30px] right-[-200px] h-[207px] lg:w-1/2 w-full z-1 lg:hidden block">
          <Image
            src="/visuals/light_trail.png"
            alt="Light trail"
            fill
            className="fade-to-top object-contain"
          />
        </div>
    </GSAPFade>
  );
}
