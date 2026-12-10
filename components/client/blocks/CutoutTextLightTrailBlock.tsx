"use client";

import Image from "next/image";
import { View } from "@/components/layout/View";
import { resolveMediaFormatUrl } from "@/lib/url.util";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { VerticalLine } from "@/lib/lines/vertical-line-util";
import type { CutoutTextLightTrailProps } from "@/types/blocks/cutout-text-light-trail.types";

export function CutoutTextLightTrailBlock({ data }: CutoutTextLightTrailProps) {
  if (!data) return null;

  const { cutoutImage, text } = data;

  return (
    <section className="bg-light-blue h-full w-full overflow-hidden">
      <View className="relative mx-auto flex flex-col-reverse gap-6 lg:flex-row">
        <VerticalLine className="border-deep-blue z-1" hideMobileLine />
        <GSAPFade
          flow="fade-to-right"
          delay={0.2}
          className="relative z-3 mt-auto w-full"
        >
          {cutoutImage?.url && (
            <Image
              src={resolveMediaFormatUrl(cutoutImage, 'large')}
              alt={text?.title || "Cutout Text Light Trail Block"}
              width={710}
              height={515}
              className="fade-to-right h-auto w-full max-w-[710px] object-cover"
            />
          )}
        </GSAPFade>
        <GSAPFade flow="fade-to-top">
          <div className="my-auto flex h-full flex-col justify-center gap-4 px-4 py-10 lg:px-0 lg:py-20">
            <h2 className="fade-to-top lg:desktop-heading-m mobile-heading-m text-deep-blue">
              {text?.title}
            </h2>
            <p className="fade-to-top lg:desktop-label-s mobile-label-s text-charcoal-gray w-full lg:max-w-[554px]">
              {text?.subtitle}
            </p>
          </div>
        </GSAPFade>

        <GSAPFade flow="fade-to-bottom" delay={0.8}>
          <div className="absolute bottom-[-50px] left-1/2 h-[207px] w-screen -translate-x-1/2 lg:bottom-[-246px] lg:h-[468px] lg:w-[1174px] z-4">
            <Image
              src="/visuals/light_trail.png"
              alt="Light trail"
              fill
              className="fade-to-bottom object-cover lg:object-contain"
            />
          </div>
        </GSAPFade>
      </View>
    </section>
  );
}
