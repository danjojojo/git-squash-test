"use client";

import { View } from "@/components/layout/View";
import { VerticalLine } from "@/lib/lines/vertical-line-util";
import { Resources } from "@/components/client/section/Resources";
import type { ResourcesProps } from "@/types/sections/resources.types";
import { ResourcesTextBlock } from "@/components/client/resources/ResourcesTextBlock";

export function ResourcesWrapper({ data }: ResourcesProps) {
  return (
    <View className="relative mx-auto flex flex-col gap-10 lg:gap-16">
      <VerticalLine className="border-deep-blue z-1" />
      <ResourcesTextBlock data={data} />
      <Resources data={data} />
    </View>
  );
}
