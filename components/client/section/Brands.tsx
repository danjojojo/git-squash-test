"use client";

import { View } from "@/components/layout/View";
import { Overline } from "@/components/shared/Overline";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { BrandCard } from "@/components/client/brands/BrandCard";
import type { BrandsProps } from "@/types/sections/brands.types";
import { LeftCurvedLine } from "@/lib/lines/left-curved-line.util";

export function Brands({ data }: BrandsProps) {
  const { text, brands } = data;

  return (
    <section className="bg-ac-white relative w-full overflow-hidden">
      <View className="relative z-3 mx-auto flex flex-col items-center gap-10 px-4 py-16 lg:py-20">
        <LeftCurvedLine variant="dark" />
        <GSAPFade flow="fade-to-top">
          <div className="fade-to-top relative z-3 flex xl:max-w-[900px] lg:max-w-[690px] flex-col items-center gap-6 text-center">
            <Overline text={text?.overline} variant="dark" />
            <h2 className="mobile-heading-m lg:desktop-heading-m text-deep-blue">
              {text?.title}
            </h2>
          </div>
        </GSAPFade>

        <GSAPFade flow="fade-to-top" stagger={0.1} delay={0.5}>
          <div className="relative z-3 flex w-full flex-wrap justify-center gap-5">
            {brands.map((brand, index) => {
              if (!brand) return null;
              return (
                <div
                  key={brand.title + index}
                  className="fade-to-top h-full w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]"
                >
                  <BrandCard brand={brand} />
                </div>
              );
            })}
          </div>
        </GSAPFade>
      </View>
    </section>
  );
}
