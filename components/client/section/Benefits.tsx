"use client";

import { Overline } from "@/components/shared/Overline";
import { IconShape } from "@/lib/icons.util";
import type { Enum_Componentcardcardicon_Icon } from "@/lib/graphql/generated/graphql";
import type { BenefitsProps } from "@/types/sections/benefits.types";
import { SecondaryHeroLine } from "@/lib/lines/secondary-hero-line.util";
import { cn } from "@/lib/utils";

function BenefitCard({
  icon,
  title,
  subtitle,
}: {
  icon: Enum_Componentcardcardicon_Icon | null;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex flex-1 flex-col gap-6 px-6 py-10">
      <div className="bg-ayala-blue text-ac-white flex size-14 shrink-0 items-center justify-center rounded-full">
        <IconShape icon={icon} />
      </div>
      <div className="flex flex-col gap-3">
        <p className="mobile-label-l lg:desktop-label-l text-deep-blue">
          {title}
        </p>
        <p className="universal-body-l text-charcoal-gray">{subtitle}</p>
      </div>
    </div>
  );
}

export function Benefits({ data, cardOrientation }: BenefitsProps) {
  const { text, cards } = data;

  if (!cards || cards.length === 0) return null;

  return (
    <section className="bg-ac-white relative w-full overflow-hidden">
      <SecondaryHeroLine className="border-deep-blue" />
      <div className="relative z-3 mx-auto flex max-w-[1440px] flex-col items-center gap-10 px-4 py-16 lg:py-20">
        {text && (
          <div className="flex flex-col items-center gap-6 text-center lg:max-w-[900px]">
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
        )}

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
                  "border-card-stroke bg-ac-white h-auto w-full border sm:w-[calc(50%-10px)]"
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
      </div>
    </section>
  );
}
