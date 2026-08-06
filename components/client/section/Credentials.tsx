"use client";

import Image from "next/image";
import { resolveMediaUrl } from "@/lib/url.util";
import type { CredentialsProps } from "@/types/sections/credentials.types";
import { SecondaryHeroLine } from "@/lib/lines/secondary-hero-line.util";

export function Credentials({ data }: CredentialsProps) {
  const { text, certifications } = data;

  if (!certifications || certifications.length === 0) {
    return null;
  }

  return (
    <section className="bg-ayala-blue relative w-full overflow-hidden">
      <SecondaryHeroLine />
      <div className="relative mx-auto flex max-w-[1440px] flex-col items-center gap-10 px-4 py-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16 lg:py-20 lg:pr-10 lg:pl-15">
        {/* Text Block */}
        {text && (
          <div className="flex flex-col items-center gap-6 text-center lg:max-w-[55%] lg:items-start lg:pl-10 lg:text-left">
            <h2 className="mobile-heading-xxs lg:desktop-heading-xxs text-ac-white">
              {text.title}
            </h2>
            <p className="mobile-label-s lg:desktop-label-s text-ac-white/80 max-w-[560px]">
              {text.subtitle}
            </p>
          </div>
        )}

        {/* Certifications */}
        <div className="flex flex-wrap justify-center gap-6 lg:justify-end lg:gap-8">
          {certifications.map((certification, index) => {
            if (!certification?.logo) return null;

            const imageUrl = resolveMediaUrl(certification.logo.url);

            return (
              <div
                key={index}
                className="relative h-[93px] w-[93px] shrink-0 lg:h-[120px] lg:w-[120px]"
              >
                <Image
                  src={imageUrl}
                  alt={
                    certification.logo.alternativeText || "Certification logo"
                  }
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 93px, 120px"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
