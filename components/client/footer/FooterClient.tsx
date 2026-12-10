"use client";

import Image from "next/image";
import { Credits } from "./Credits";
import { FooterColumn } from "./FooterColumn";
import { CTA } from "@/components/shared/CTA";
import { getCtaHref } from "@/lib/route.util";
import { View } from "@/components/layout/View";
import { useGlobal } from "@/contexts/global.context";
import { resolveMediaFormatUrl } from "@/lib/url.util";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { Overline } from "@/components/shared/Overline";
import { SocialLinks } from "@/components/shared/SocialLinks";
import { VerticalLine } from "@/lib/lines/vertical-line-util";
import type {
  FooterClientProps,
  FooterPageItem,
  FooterServiceItem,
} from "@/types/layout/footer.types";

export function FooterClient({ footer }: FooterClientProps) {
  const { socials, siteSettings } = useGlobal();

  return (
    <footer className="bg-dark-blue text-ac-white relative h-full overflow-hidden">
      <View className="relative mx-auto w-full px-4 py-[60px] lg:py-15 lg:pr-10 lg:pl-[100px] xl:pl-[155px]">
        <VerticalLine />
        <GSAPFade flow="fade-to-top">
          <div className="fade-to-top mb-10 flex max-w-[900px] flex-col gap-6">
            {footer?.text?.overline && <Overline text={footer.text.overline} />}
            {footer?.text?.title && (
              <h2 className="desktop-heading-m text-ac-white max-lg:mobile-heading-m max-w-[343px] lg:max-w-full">
                {footer.text?.title}
              </h2>
            )}
            {footer?.cta && (
              <div className="lg:hidden">
                <CTA
                  as="link"
                  type="Page"
                  href={getCtaHref(footer.cta)}
                  newTab={footer?.cta.link.newTab}
                  label={footer?.cta.label}
                  variant="secondary"
                  className="fade-to-top"
                />
              </div>
            )}
          </div>
        </GSAPFade>

        <div className="relative flex h-full flex-col gap-10 lg:flex lg:flex-row lg:items-start lg:justify-between lg:gap-0">
          {footer.cta && (
            <div className="hidden flex-col items-start gap-10 lg:flex">
              {socials && <SocialLinks socials={socials} />}
              <GSAPFade flow="fade-to-top">
                <CTA
                  as="link"
                  type="Page"
                  href={getCtaHref(footer.cta)}
                  newTab={footer.cta.link.newTab}
                  label={footer.cta.label}
                  variant="secondary"
                  className="fade-to-top border-none"
                />
              </GSAPFade>
            </div>
          )}

          {footer?.logo?.url && (
            <div className="relative order-3 lg:absolute lg:bottom-0 lg:left-0 lg:order-none">
              <GSAPFade flow="fade-to-top" className="w-full">
                <Image
                  src={resolveMediaFormatUrl(footer.logo, "small")}
                  alt={footer.logo.alternativeText ?? "AC Logistics"}
                  height={139}
                  width={438}
                  className="fade-to-top h-[63px] w-auto object-contain lg:h-[139px]"
                />
              </GSAPFade>
            </div>
          )}

          <div className="order-1 ml-0 grid grid-cols-1 gap-10 lg:order-none lg:mb-20 lg:ml-40 lg:w-[600px] lg:shrink-0 lg:grid-cols-[205px_minmax(0,1fr)] lg:gap-x-5 lg:gap-y-5 xl:mb-10 xl:w-[785px] xl:shrink-0 xl:grid-cols-[325px_minmax(0,1fr)] xl:gap-x-5 xl:gap-y-5">
            {footer?.pages.length > 0 && (
              <FooterColumn
                title={footer.pagesTitle}
                links={footer.pages as FooterPageItem[]}
                linkPrefix=""
              />
            )}
            {footer?.services.length > 0 && (
              <FooterColumn
                title={footer.servicesTitle}
                links={footer.services as FooterServiceItem[]}
                linkPrefix={`/${siteSettings?.servicesRoute?.slug ?? "services"}`}
              />
            )}
          </div>

          {socials && (
            <div className="order-4 lg:order-none lg:hidden">
              <SocialLinks socials={socials} />
            </div>
          )}
        </div>

        <Credits
          copyright={footer.copyright}
          privacyPolicyPage={footer.privacyPolicyPage}
          termsOfServicePage={footer.termsOfServicePage}
          whistleBlowerPolicyPage={footer.whistleBlowerPolicyPage}
        />
      </View>
    </footer>
  );
}
