"use client";

import Link from "next/link";
import Image from "next/image";
import { View } from "@/components/layout/View";
import { resolveMediaUrl } from "@/lib/url.util";
import { Overline } from "@/components/shared/Overline";
import { GSAPFade } from "@/components/shared/GSAPFade";
import type { LogosProps } from "@/types/sections/logos.types";
import { SecondaryHeroLine } from "@/lib/lines/secondary-hero-line.util";

export function Logos({ data }: LogosProps) {
  const { text, brands } = data;

  return (
    <section className="bg-ac-white relative w-full overflow-hidden">
      <SecondaryHeroLine className="border-deep-blue" />
      <View className="relative z-3 mx-auto flex flex-col items-center gap-11 px-4 py-16 lg:py-20">
        <GSAPFade flow="fade-to-top">
          {text && (
            <div className="fade-to-top flex flex-col items-center gap-6 text-center lg:max-w-[900px]">
              <Overline text={text.overline} variant="dark" />
              <h2 className="mobile-heading-m lg:desktop-heading-m text-deep-blue">
                {text.title}
              </h2>
            </div>
          )}
        </GSAPFade>

        <GSAPFade flow="fade-to-top" stagger={0.1} delay={0.5}>
          <div className="flex w-full flex-wrap justify-center gap-5 gap-y-14">
            {brands.map((brand, index) => {
              if (!brand?.logo?.url) return null;
              return (
                <Link
                  href={brand?.url || "#"}
                  target="_blank"
                  key={brand?.logo?.url ?? index}
                  className="fade-to-top relative mb-14 flex h-[123px] w-[calc(50%-10px)] items-center justify-center lg:w-[calc(24%-14px)]"
                >
                  <Image
                    src={resolveMediaUrl(brand.logo.url)}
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
      </View>
    </section>
  );
}
