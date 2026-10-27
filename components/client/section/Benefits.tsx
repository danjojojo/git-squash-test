"use client";

import { cn } from "@/lib/utils";
import { View } from "@/components/layout/View";
import { hasOrphanedCard } from "@/lib/math.util";
import { BenefitCard } from "../benefits/BenefitCard";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { Overline } from "@/components/shared/Overline";
import { VerticalLine } from "@/lib/lines/vertical-line-util";
import type { BenefitsProps } from "@/types/sections/benefits.types";

export function Benefits({ data, cardOrientation }: BenefitsProps) {
  const { text, cards } = data;

  if (!cards || cards.length === 0) return null;

  return (
    <section className="bg-ac-white relative w-full overflow-hidden">
      <View className="relative z-3 mx-auto flex flex-col items-center gap-10 px-4 py-16 lg:px-0 lg:py-20">
        <VerticalLine className="border-deep-blue" />
        {text && (
          <GSAPFade flow="fade-to-top">
            <div className="fade-to-top relative z-3 flex flex-col items-center gap-6 text-center lg:max-w-[690px] xl:max-w-[900px]">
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

        {cards && cards.length > 0 && (
          <GSAPFade flow="fade-to-top" stagger={0.2}>
            <div
              className={cn(
                "relative z-3 mx-auto flex w-full flex-wrap justify-center gap-5",
                cardOrientation === "portrait" &&
                  hasOrphanedCard(cards.length) &&
                  "lg:!max-w-[1280px]"
              )}
            >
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
        )}
      </View>
    </section>
  );
}
