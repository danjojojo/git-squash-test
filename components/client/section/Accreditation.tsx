"use client";

import Image from "next/image";
import { resolveMediaFormatUrl, resolveMediaUrl } from "@/lib/url.util";
import { View } from "@/components/layout/View";
import { Overline } from "@/components/shared/Overline";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { LeftCurvedLine } from "@/lib/lines/left-curved-line.util";
import type { AccreditationProps } from "@/types/sections/accreditation.types";

export function Accreditation({ data }: AccreditationProps) {
  const { text, certifications } = data;

  return (
    <View className="relative mx-auto flex w-full flex-col items-center justify-center gap-16 px-4 py-10 lg:px-0 lg:py-20">
      <LeftCurvedLine />
      <GSAPFade
        flow="fade-to-top"
        stagger={0.2}
        className="relative z-3 flex w-full flex-col items-center justify-center gap-6 lg:max-w-[690px] xl:max-w-[900px]"
      >
        <Overline text={text?.overline} className="fade-to-top" />
        {text?.title && (
          <h2 className="lg:desktop-heading-m mobile-heading-m fade-to-top text-ac-white w-full text-center">
            {text.title}
          </h2>
        )}
        {text?.subtitle && (
          <p className="fade-to-top lg:desktop-label-s mobile-label-s text-ac-white w-full max-w-[554px] text-center">
            {text.subtitle}
          </p>
        )}
      </GSAPFade>
      {certifications && certifications.length > 0 && (
        <GSAPFade
          flow="fade-to-top"
          stagger={0.3}
          className="relative z-3 flex flex-row flex-wrap items-stretch justify-center"
        >
          {certifications.map((certification, index) => (
            <div
              className="border-ac-white/75 fade-to-top bg-ayala-blue flex w-full flex-col gap-6 border p-4 lg:min-h-[398px] lg:w-[453px] lg:p-10"
              key={index}
            >
              {certification?.logo?.url && (
                <Image
                  src={resolveMediaFormatUrl(certification.logo, "small")}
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
    </View>
  );
}
