import { CTA } from "@/components/shared/CTA";
import { resolveLinkUrl } from "@/lib/url.util";
import { View } from "@/components/layout/View";
import { Overline } from "@/components/shared/Overline";
import { LeftCurvedLine } from "@/lib/lines/left-curved-line.util";
import type { RecirculationSectionProps } from "@/types/sections/recirculation.types";

export function RecirculationTextBlock({ data }: RecirculationSectionProps) {
  const { text, cta } = data;
  return (
    <View className="relative mx-auto flex flex-col justify-center px-4 pt-10 pb-5 lg:items-center lg:gap-20 lg:px-10 lg:py-20">
      <LeftCurvedLine />
      <div className="flex flex-col items-start gap-6 lg:max-w-[690px] lg:items-center xl:max-w-[900px]">
        <Overline text={text?.overline} variant="light" />
        <h2 className="text-ac-white lg:desktop-heading-m mobile-heading-m">
          {text?.title}
        </h2>
        <CTA
          as="link"
          href={resolveLinkUrl(cta?.link)}
          label={cta?.label || "View More"}
          variant="secondary"
          newTab={cta?.link.newTab}
          className="border-transparent"
        />
      </div>
    </View>
  );
}
