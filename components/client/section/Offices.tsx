import { cn } from "@/lib/utils";
import { View } from "@/components/layout/View";
import { Overline } from "@/components/shared/Overline";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { VerticalLine } from "@/lib/lines/vertical-line-util";
import { CopyPhoneButton } from "@/components/client/contact-us/CopyPhoneButton";
import type { OfficesProps } from "@/types/sections/offices.types";
import { hasOrphanedCard } from "@/lib/math.util";

export function Offices({ data }: OfficesProps) {
  const { text, offices } = data;

  return (
    <View className="relative mx-auto flex flex-col items-center gap-16 px-4 py-10 lg:px-0 lg:py-20">
      <VerticalLine className="border-deep-blue" />
      {text && (
        <GSAPFade
          flow="fade-to-top"
          className="relative z-3 flex w-full max-w-[805px] flex-col items-center gap-6 text-center"
        >
          <Overline
            text={text.overline}
            variant="dark"
            className="fade-to-top"
          />
          <h2 className="mobile-heading-s lg:desktop-heading-s text-deep-blue fade-to-top w-full">
            {text.title}
          </h2>
        </GSAPFade>
      )}

      {offices && offices.length > 0 && (
        <GSAPFade
          flow="fade-to-top"
          stagger={0.2}
          delay={0.2}
          className={cn(
            "relative z-3 flex h-full w-full flex-row flex-wrap items-stretch justify-center gap-5",
            hasOrphanedCard(offices.length) && "lg:!max-w-[1280px]"
          )}
        >
          {offices.map((office, index) => {
            if (!office) return null;

            const contactNumbers = office.contactNumber
              ? office.contactNumber
                  .split(",")
                  .map((c) => c.trim())
                  .filter(Boolean)
              : null;

            return (
              <div
                key={index}
                className="bg-ac-white border-light-gray fade-to-top flex h-auto w-full max-w-[375px] flex-col gap-4 border p-[25px] lg:max-w-[320px] lg:min-w-[320px]"
              >
                {office.type?.name && (
                  <div className="bg-light-blue self-start rounded-full px-2 py-1">
                    <span className="universal-body-s text-ayala-blue whitespace-nowrap">
                      {office.type.name}
                    </span>
                  </div>
                )}
                <p className="text-deep-blue text-[28px] leading-[1.2] font-[var(--font-aptos-light)] tracking-[-1.4px]">
                  {office.title}
                </p>
                <p className="universal-body-s text-charcoal-gray">
                  {office.location}
                </p>
                {contactNumbers && (
                  <div className="flex flex-col">
                    {contactNumbers.map((number, idx) => (
                      <CopyPhoneButton phoneNumber={number} key={idx} />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </GSAPFade>
      )}
    </View>
  );
}
