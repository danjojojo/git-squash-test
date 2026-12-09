import Image from "next/image";
import { View } from "@/components/layout/View";
import { resolveMediaFormatUrl } from "@/lib/url.util";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { Overline } from "@/components/shared/Overline";
import { VerticalLine } from "@/lib/lines/vertical-line-util";
import type { ProcessProps } from "@/types/sections/process.types";

export function Process({ data }: ProcessProps) {
  const { text, processes } = data;

  return (
    <View className="relative mx-auto flex w-full flex-col justify-between gap-16 px-4 pt-10 md:flex-row lg:flex-row lg:gap-0 lg:px-10 lg:pt-20">
      <VerticalLine />
      <GSAPFade
        flow="fade-to-top"
        stagger={0.2}
        className="flex w-full flex-col gap-6 lg:ml-10 lg:max-w-[300px] xl:ml-20 xl:max-w-[475px]"
      >
        <Overline
          text={text?.overline}
          variant="dark"
          className="fade-to-top"
        />
        <h2 className="xl:desktop-heading-m lg:desktop-heading-s mobile-heading-m text-deep-blue fade-to-top">
          {text?.title}
        </h2>
        <p className="lg:desktop-label-s mobile-label-s text-charcoal-gray fade-to-top">
          {text?.subtitle}
        </p>
      </GSAPFade>
      {processes && processes.length > 0 && (
        <GSAPFade
          flow="fade-to-top"
          delay={0.6}
          stagger={0.6}
          className="flex w-full flex-col items-center justify-end"
        >
          {processes.map((process, index) => (
            <div className="flex w-full flex-row justify-end gap-5" key={index}>
              <div className="lg:w-[93px]">
                <div className="bg-ac-orange mx-auto flex h-10 w-10 items-center justify-center rounded-full">
                  <span className="text-ac-white lg:desktop-label-s mobile-label-s">
                    {index + 1}
                  </span>
                </div>
                <div className="border-light-gray mx-auto h-full w-0 border" />
              </div>
              <div className="bg-ac-white fade-to-top mb-6 flex w-full flex-col md:max-w-[375px] lg:max-w-[672px] lg:flex-row lg:gap-5 lg:p-4">
                {process?.image?.url && (
                  <Image
                    src={resolveMediaFormatUrl(process.image, "small")}
                    alt={process?.text?.title ?? `Process ${index + 1}`}
                    width={194}
                    height={109}
                    className="h-auto w-full object-cover lg:h-[194px] lg:w-[194px] lg:shrink-0"
                  />
                )}
                <div className="flex flex-col gap-4 p-4 lg:p-0">
                  {process?.text?.overline && (
                    <p className="universal-overline text-dark-gray">
                      {process.text.overline}
                    </p>
                  )}
                  {process?.text?.title && (
                    <h3 className="lg:desktop-label-l mobile-label-l text-deep-blue">
                      {process.text.title}
                    </h3>
                  )}
                  {process?.text?.subtitle && (
                    <p className="universal-body-m text-charcoal-gray">
                      {process?.text?.subtitle}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </GSAPFade>
      )}
    </View>
  );
}
