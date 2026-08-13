"use client";

import Image from "next/image";
import { resolveMediaUrl } from "@/lib/url.util";
import { Overline } from "@/components/shared/Overline";
import type { AccreditationProps } from "@/types/sections/accreditation.types";
import { GSAPFade } from "@/components/shared/GSAPFade";

export function Accreditation({ data }: AccreditationProps) {
  const { text, certifications } = data;

  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-center gap-16 px-4 py-10 lg:px-10 lg:py-20">
      <GSAPFade
        flow="fade-to-top"
        stagger={0.2}
        className="flex w-full flex-col items-center justify-center gap-6"
      >
        <Overline text={text?.overline} className="fade-to-top" />
        <h2 className="lg:desktop-heading-m mobile-heading-m fade-to-top w-full max-w-[900px] text-center">
          {text?.title}
        </h2>
        <p className="fade-to-top lg:desktop-label-s mobile-label-s w-full max-w-[554px] text-center">
          {text?.subtitle}
        </p>
      </GSAPFade>
      {certifications && certifications.length > 0 && (
        <GSAPFade
          flow="fade-to-top"
          stagger={0.3}
          className="flex h-full flex-row flex-wrap items-center justify-center"
        >
          {certifications.map((certification, index) => (
            <div
              className="border-ac-white/75 fade-to-top flex h-full w-full flex-col gap-6 border p-4 lg:w-[453px] lg:p-10 lg:not-last:border-r-0"
              key={index}
            >
              {certification?.logo?.url && (
                <Image
                  src={resolveMediaUrl(certification.logo.url)}
                  alt={certification.title}
                  width={120}
                  height={120}
                  className="h-16 w-16 object-contain lg:h-30 lg:w-30"
                />
              )}
              <div className="flex flex-col gap-4">
                <p className="lg:desktop-label-l mobile-label-l text-ac-white">
                  {certification?.title}
                </p>
                <p className="universal-body-l text-ac-white">
                  {certification?.description}
                </p>
              </div>
            </div>
          ))}
        </GSAPFade>
      )}
    </div>
  );
}
