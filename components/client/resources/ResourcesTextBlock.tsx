"use client";

import { View } from "@/components/layout/View";
import { Overline } from "@/components/shared/Overline";
import { GSAPFade } from "@/components/shared/GSAPFade";
import type { ResourcesProps } from "@/types/sections/resources.types";

export function ResourcesTextBlock({ data }: ResourcesProps) {
  const { text } = data;

  return (
    <View className="lg:mx-auto flex flex-col justify-center px-4 pt-10 pb-5 lg:items-center lg:gap-20 lg:px-10 lg:py-20">
      <GSAPFade
        flow="fade-to-top"
        className="flex flex-col items-start gap-6 lg:items-center"
      >
        <Overline
          text={text?.overline}
          variant="dark"
          className="fade-to-top"
        />
        <h2 className="text-deep-blue lg:desktop-heading-m mobile-heading-m fade-to-top">
          {text?.title}
        </h2>
      </GSAPFade>
    </View>
  );
}
