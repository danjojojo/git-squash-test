"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Overline } from "@/components/shared/Overline";
import { CTA } from "@/components/shared/CTA";
import { OfficerModal } from "@/components/client/officers/OfficerModal";
import { BrandsModal } from "@/components/client/brands/BrandsModal";
import { resolveMediaUrl } from "@/lib/url.util";
import type {
  BrandsFragmentFragment,
  OfficerFragmentFragment,
} from "@/lib/graphql/generated/graphql";
import { SecondaryHeroLine } from "@/lib/lines/secondary-hero-line.util";
import { BrandsProps } from "@/types/sections/brands.types";

function BrandCard({
  brand,
}: {
  brand: BrandsFragmentFragment["brands"][number];
}) {
  if (!brand) return null;
  const { title, overline, subtitle, logo, url } = brand;

  return (
    <div className="border-light-gray flex h-[460px] flex-col items-center gap-4 border bg-white p-6">
      <div className="relative h-[134px] w-full overflow-hidden lg:h-[152px] lg:w-[377px]">
        <Image
          src={resolveMediaUrl(logo.url)}
          alt={logo.alternativeText ?? title}
          fill
          className="object-contain"
          sizes="176px"
        />
      </div>
      <div className="flex h-full max-w-[280px] flex-col items-center gap-4">
        <div className="flex flex-1 flex-col items-center gap-4 text-center">
          <p className="universal-overline text-charcoal-gray line-clamp-2">
            {overline}
          </p>
          <p className="mobile-label-l lg:desktop-label-l text-deep-blue text-[24px]">
            {title}
          </p>
          <p className="universal-body-m text-charcoal-gray line-clamp-7">
            {subtitle}
          </p>
        </div>
        <div className="flex flex-row gap-2">
          {url && (
            <CTA
              as="link"
              href={url ?? "#"}
              label="Get in Touch"
              newTab
              className="mt-auto"
            />
          )}
          <BrandsModal
            brand={brand}
            trigger={
              <button className="border-ayala-blue hover:bg-ayala-blue flex size-15 cursor-pointer items-center justify-center rounded-full border transition-colors [&:hover>svg]:text-white">
                <ArrowRight
                  className="text-ayala-blue size-8 transition-colors"
                  strokeWidth={1}
                />
              </button>
            }
          />
        </div>
      </div>
    </div>
  );
}

export function Brands({ data }: BrandsProps) {
  const { text, brands } = data;

  if (!brands || brands.length === 0) return null;

  return (
    <section className="bg-ac-white relative w-full overflow-hidden">
      <SecondaryHeroLine />
      <div className="relative z-3 mx-auto flex max-w-[1440px] flex-col items-center gap-10 px-4 py-16 lg:py-20">
        {text && (
          <div className="flex max-w-[900px] flex-col items-center gap-6 text-center">
            {text && (
              <>
                <Overline text={text.overline} variant="dark" />
                <h2 className="mobile-heading-m lg:desktop-heading-m text-deep-blue">
                  {text.title}
                </h2>
              </>
            )}
          </div>
        )}

        <div className="flex w-full flex-wrap justify-center gap-5">
          {brands.map((brand, index) => {
            if (!brand) return null;
            return (
              <div
                key={brand.title + index}
                className="h-full w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]"
              >
                <BrandCard brand={brand} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
