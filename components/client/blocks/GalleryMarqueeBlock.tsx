"use client";

import { View } from "@/components/layout/View";
import { Overline } from "@/components/shared/Overline";
import { LeftCurvedLine } from "@/lib/lines/left-curved-line.util";
import { GalleryMarquee } from "@/components/shared/GalleryMarquee";
import type { GalleryMarqueeProps } from "@/types/blocks/gallery-marquee.types";

export function GalleryMarqueeBlock({ data }: GalleryMarqueeProps) {
  if (!data) return null;

  const { text, gallery } = data;
  return (
    <section className="bg-ayala-blue relative w-full overflow-hidden">
      <View className="relative mx-auto flex w-full flex-col items-center justify-center pt-10 lg:pt-20">
        <LeftCurvedLine />
        <div className="relative z-3 flex flex-col items-center justify-center gap-6 px-4 lg:max-w-[690px] xl:max-w-[900px]">
          <Overline text={text?.overline} />
          <h2 className="lg:desktop-heading-m mobile-heading-m text-ac-white text-center">
            {text?.title}
          </h2>
        </div>
        <GalleryMarquee slides={gallery} />
      </View>
    </section>
  );
}
