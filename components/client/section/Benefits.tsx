"use client";

import { cn } from "@/lib/utils";
import { View } from "@/components/layout/View";
import { BenefitCard } from "../benefits/BenefitCard";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { Overline } from "@/components/shared/Overline";
import type { BenefitsProps } from "@/types/sections/benefits.types";
import { SecondaryHeroLine } from "@/lib/lines/secondary-hero-line.util";

export function Benefits({ data, cardOrientation }: BenefitsProps) {
  const { text, cards } = data;

  if (!cards || cards.length === 0) return null;

  return (
    <section className="bg-ac-white relative w-full overflow-hidden">
      <SecondaryHeroLine className="border-deep-blue" />
      <View className="relative z-3 mx-auto flex flex-col items-center gap-10 px-4 py-16 lg:py-20">
        {text && (
          <GSAPFade flow="fade-to-top">
            <div className="fade-to-top flex flex-col items-center gap-6 text-center lg:max-w-[900px]">
              <Overline text={text.overline} variant="dark" />
              <h2 className="mobile-heading-m lg:desktop-heading-m text-deep-blue">
                {text.title}
              </h2>
              {text.subtitle && (
                <p className="mobile-label-s lg:desktop-label-s text-charcoal-gray max-w-[560px]">
                  {text.subtitle}
                </p>
              )}
            </div>
          </GSAPFade>
        )}

        <GSAPFade flow="fade-to-top" stagger={0.2}>
          <div className="flex w-full flex-wrap justify-center gap-5">
            {cards.map((card, index) => {
              if (!card?.text) return null;
              return (
                <div
                  key={card.id ?? index}
                  className={cn(
                    cardOrientation === "portrait"
                      ? "lg:w-[325px]"
                      : "lg:w-[440px]",
                    "border-light-gray bg-ac-white fade-to-top h-auto w-full border sm:w-[calc(50%-10px)]"
                  )}
                >
                  <BenefitCard
                    icon={card.icon}
                    title={card.text.title}
                    subtitle={card.text.subtitle}
                  />
                </div>
              );
            })}
          </div>
        </GSAPFade>
      </View>
    </section>
  );
}
