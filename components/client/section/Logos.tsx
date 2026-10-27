"use client";

import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { View } from "@/components/layout/View";
import { resolveMediaFormatUrl } from "@/lib/url.util";
import { Overline } from "@/components/shared/Overline";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { VerticalLine } from "@/lib/lines/vertical-line-util";
import type { LogosProps } from "@/types/sections/logos.types";
import { hasOrphanedCard } from "@/lib/math.util";

export function Logos({ data }: LogosProps) {
  const { text, brands } = data;

  return (
    <section className="bg-ac-white relative w-full overflow-hidden">
      <View className="relative z-3 mx-auto flex flex-col items-center gap-11 px-4 py-16 lg:py-20">
        <VerticalLine className="border-deep-blue" />
        <GSAPFade flow="fade-to-top">
          {text && (
            <div className="fade-to-top relative z-3 flex flex-col items-center gap-6 text-center lg:max-w-[900px]">
              <Overline text={text.overline} variant="dark" />
              <h2 className="mobile-heading-m lg:desktop-heading-m text-deep-blue">
                {text.title}
              </h2>
            </div>
          )}
        </GSAPFade>

        {brands && brands.length > 0 && (
          <GSAPFade flow="fade-to-top" stagger={0.1} delay={0.5}>
            <div
              className={cn(
                "relative z-3 flex h-full w-full max-w-[1280px] flex-wrap items-center justify-center gap-5 gap-y-14",
                hasOrphanedCard(brands.length) && "lg:!max-w-[1000px]"
              )}
            >
              {brands.map((brand, index) => {
                if (!brand?.logo?.url) return null;
                return (
                  <Link
                    href={brand?.url || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    key={`${brand?.logo?.url}-${index}`}
                    className="fade-to-top relative flex h-full w-[calc(50%-10px)] items-center justify-center lg:w-auto"
                  >
                    <Image
                      src={resolveMediaFormatUrl(brand.logo, "small")}
                      alt={brand.title}
                      width={305}
                      height={123}
                      className="object-contain"
                    />
                  </Link>
                );
              })}
            </div>
          </GSAPFade>
        )}
      </View>
    </section>
  );
}
