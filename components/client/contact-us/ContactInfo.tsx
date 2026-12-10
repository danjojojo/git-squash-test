"use client";

import { useGlobal } from "@/contexts/global.context";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { Overline } from "@/components/shared/Overline";
import { SocialLinks } from "@/components/shared/SocialLinks";
import { VerticalLine } from "@/lib/lines/vertical-line-util";
import type { ContactSectionProps } from "@/types/sections/contact.types";

export function ContactInfo({ data }: ContactSectionProps) {
  const { socials, contactInfo: contactInfoData } = useGlobal();
  const { contactInfo } = data;
  const infoItems = contactInfoData?.info?.filter(Boolean) ?? [];

  return (
    <div className="bg-ayala-blue relative order-2 flex flex-col gap-10 px-4 py-10 lg:order-1 lg:shrink-0 lg:py-20 lg:pr-10 lg:pl-[80px] xl:pl-[133px]">
      <VerticalLine />
      <GSAPFade
        flow="fade-to-top"
        stagger={0.2}
        className="flex flex-col gap-6"
      >
        <Overline text={contactInfo?.text?.overline} className="fade-to-top" />
        <h2 className="desktop-heading-xxs text-ac-white fade-to-top">
          {contactInfo?.text?.title}
        </h2>
      </GSAPFade>

      {infoItems.length > 0 && (
        <GSAPFade
          flow="fade-to-top"
          stagger={0.2}
          className="flex flex-col gap-6"
        >
          {infoItems.map((item, i) => (
            <div key={i} className="fade-to-top flex flex-col gap-1">
              <span className="universal-overline text-neutral-orange max-w-[281px] lg:max-w-full">
                {item?.title}
              </span>
              <span className="universal-body-m text-ac-white">
                {item?.subtitle}
              </span>
            </div>
          ))}
        </GSAPFade>
      )}

      {socials && <SocialLinks socials={socials} />}
    </div>
  );
}
