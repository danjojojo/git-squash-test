"use client";

import { Menu } from "./shared/Menu";
import { Logo } from "./shared/Logo";
import { CTA } from "@/components/shared/CTA";
import { getCtaHref } from "@/lib/route.util";
import { MobileMegaMenu } from "./menu/MobileMegaMenu";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { useHeaderContext } from "@/contexts/header.context";
import { MobileNavigation } from "./navigation/MobileNavigation";
import type { MobileHeaderProps } from "@/types/layout/header.types";

export function MobileHeader({ header }: MobileHeaderProps) {
  const { mobileHeader, toggleMobileHeader } = useHeaderContext();

  return (
    <div
      className="bg-ac-white fixed inset-0 z-50 flex flex-col lg:hidden"
      data-lenis-prevent
    >
      {/* Header bar */}
      <div className="flex h-16 shrink-0 items-center px-5 shadow-[0px_2px_4px_rgba(0,0,0,0.08)]">
        <Logo header={header} type="mobile" />
        <div className="flex-1" />
        <Menu type="close" />
      </div>

      <div className="custom-scrollbar min-h-0 flex-1 overflow-y-auto">
        {mobileHeader.menu?.open ? (
          <MobileMegaMenu />
        ) : (
          <GSAPFade
            flow="fade-to-top"
            stagger={0.1}
            className="flex h-full flex-col justify-between p-3"
          >
            {header.navigation?.home && (
              <MobileNavigation
                title={header.navigation.home?.title}
                link={header.navigation.home?.link}
              />
            )}
            {header.navigation?.aboutUs && (
              <MobileNavigation
                title={header.navigation.aboutUs?.title}
                link={header.navigation.aboutUs?.link}
              />
            )}
            {header.navigation?.services && (
              <MobileNavigation
                title={header.navigation.services?.title}
                link={header.navigation.services?.link}
                items={header.navigation.services?.services}
              />
            )}
            {header.navigation?.industries && (
              <MobileNavigation
                title={header.navigation.industries?.title}
                link={header.navigation.industries?.link}
                items={header.navigation.industries?.industries}
              />
            )}
            {header.navigation?.stories && (
              <MobileNavigation
                title={header.navigation.stories?.title}
                link={header.navigation.stories?.link}
              />
            )}
            {header.navigation?.careers && (
              <MobileNavigation
                title={header.navigation.careers?.title}
                link={header.navigation.careers?.link}
              />
            )}

            {header.cta && (
              <div className="mt-auto px-4 pt-6">
                <CTA
                  as="link"
                  type="Page"
                  href={getCtaHref(header.cta)}
                  newTab={header.cta.link.newTab}
                  label={header.cta.label}
                  variant="primary"
                  onClick={toggleMobileHeader}
                  className="fade-to-top w-full justify-center"
                />
              </div>
            )}
          </GSAPFade>
        )}
      </div>
    </div>
  );
}
