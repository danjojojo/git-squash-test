"use client";

import { CTA } from "@/components/shared/CTA";
import { getCtaHref } from "@/lib/route.util";
import { View } from "@/components/layout/View";
import { OfficerCard } from "../officers/OfficerCard";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { Overline } from "@/components/shared/Overline";
import { LeftCurvedLine } from "@/lib/lines/left-curved-line.util";
import type { OfficersProps } from "@/types/sections/officers.types";
import { VerticalLine } from "@/lib/lines/vertical-line-util";

export function Officers({ data }: OfficersProps) {
  const { text, cta, officers } = data;
  const ctaHref = getCtaHref(cta);

  return (
    <section className="bg-ayala-blue relative w-full overflow-hidden">
      <View className="relative z-3 mx-auto flex flex-col items-center gap-20 px-4 py-16 lg:py-20">
        <LeftCurvedLine />
        <GSAPFade flow="fade-to-top">
          <div className="fade-to-top relative z-3 flex flex-col items-center gap-6 text-center lg:max-w-[690px] xl:max-w-[900px]">
            {text && (
              <>
                <Overline text={text.overline} variant="light" />
                <h2 className="mobile-heading-m lg:desktop-heading-m text-ac-white">
                  {text.title}
                </h2>
              </>
            )}
            {cta && (
              <CTA
                as="link"
                href={ctaHref}
                label={cta.label}
                variant="secondary"
                newTab={cta.link.newTab}
                className="px-5 py-2 !text-[16px] lg:px-6 lg:py-4 lg:!text-[18px]"
              />
            )}
          </div>
        </GSAPFade>

        <GSAPFade flow="fade-to-top" stagger={0.3} className="w-full">
          {officers && officers.length > 0 && (
            <div className="relative z-3 flex w-full flex-wrap justify-center gap-5">
              {officers.map((officer, index) => {
                if (!officer) return null;
                return (
                  <div
                    key={officer.name + index}
                    className="fade-to-top w-full max-w-[363.3333px] shrink-0"
                  >
                    <OfficerCard officer={officer} />
                  </div>
                );
              })}
            </div>
          )}
        </GSAPFade>
      </View>
    </section>
  );
}
