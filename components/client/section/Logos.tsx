"use client";

import { Overline } from "@/components/shared/Overline";
import { resolveMediaUrl } from "@/lib/url.util";
import type { LogosProps } from "@/types/sections/logos.types";
import Image from "next/image";
import Link from "next/link";
import { SecondaryHeroLine } from "@/lib/lines/secondary-hero-line.util";

export function Logos({ data }: LogosProps) {
  const { text, brands } = data;

  if (!brands || brands.length === 0) return null;

  return (
    <section className="bg-ac-white relative w-full overflow-hidden">
      <SecondaryHeroLine className="border-deep-blue" />
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-10 px-4 py-16 lg:py-20 relative z-3">
        {text && (
          <div className="flex flex-col items-center gap-6 text-center lg:max-w-[900px]">
            <Overline text={text.overline} variant="dark" />
            <h2 className="mobile-heading-m lg:desktop-heading-m text-deep-blue">
              {text.title}
            </h2>
          </div>
        )}

        <div className="flex w-full flex-wrap justify-center gap-5 gap-y-14">
          {brands.map((brand, index) => {
            if (!brand?.logo?.url) return null;
            return (
              <Link
                href={brand?.url || "#"}
                target="_blank"
                key={brand?.logo?.url ?? index}
                className="relative flex h-[123px] w-[calc(50%-10px)] items-center justify-center lg:w-[calc(24%-14px)]"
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
      </div>
    </section>
  );
}
