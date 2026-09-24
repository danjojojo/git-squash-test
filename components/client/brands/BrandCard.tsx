import Image from "next/image";
import { cn } from "@/lib/utils";
import { CTA } from "../../shared/CTA";
import { BrandsModal } from "./BrandsModal";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { resolveMediaFormatUrl } from "@/lib/url.util";
import type { BrandCardProps } from "@/types/sections/brands.types";

export function BrandCard({ brand, className }: BrandCardProps) {
  if (!brand) return null;
  const { title, overline, subtitle, logo, url } = brand;

  return (
    <div
      className={cn(
        className,
        "border-light-gray flex h-[460px] w-full flex-col items-center gap-4 border bg-white p-6"
      )}
    >
      <div className="relative h-[134px] w-full overflow-hidden lg:h-[152px] lg:w-[377px]">
        <Image
          src={resolveMediaFormatUrl(logo, "small")}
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
              <button
                aria-label={`View more about ${title}`}
                className="border-ayala-blue hover:bg-ayala-blue flex size-15 cursor-pointer items-center justify-center rounded-full border transition-colors [&:hover>svg]:text-white"
              >
                <ArrowRightIcon
                  aria-hidden="true"
                  className="text-ayala-blue size-8 transition-colors"
                  weight="thin"
                />
              </button>
            }
          />
        </div>
      </div>
    </div>
  );
}
