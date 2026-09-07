"use client";

import { cn } from "@/lib/utils";
import { Logo } from "./shared/Logo";
import { Menu } from "./shared/Menu";
import { MegaMenu } from "./menu/MegaMenu";
import { MobileHeader } from "./MobileHeader";
import { getCtaHref } from "@/lib/route.util";
import { CTA } from "@/components/shared/CTA";
import { View } from "@/components/layout/View";
import { useLockScroll } from "@/hooks/useLockScroll";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { useHeaderContext } from "@/contexts/header.context";
import { DesktopNavigation } from "./navigation/DesktopNavigation";
import type { HeaderClientProps } from "@/types/layout/header.types";

export function HeaderClient({ header }: HeaderClientProps) {
  const { isFilled, megaMenu, mobileHeader } = useHeaderContext();
  useLockScroll(megaMenu.open || mobileHeader.open);

  return (
    <>
      <GSAPFade
        flow="fade-to-bottom"
        delay={!isFilled ? 0.8 : 0}
        stagger={0.05}
        className="opacity-0"
      >
        <header
          className={cn(
            "fade-to-bottom fixed top-0 right-0 left-0 z-50 flex flex-col transition-[background-color,box-shadow] duration-300",
            isFilled && "bg-ac-white shadow-[0px_2px_4px_rgba(0,0,0,0.08)]"
          )}
        >
          <View className="mx-auto flex w-full items-center justify-between px-10 py-4 max-lg:h-16 max-lg:px-5 max-lg:py-0">
            <Logo header={header} type="desktop" />
            <div className="hidden items-center lg:flex lg:gap-5 xl:gap-10">
              <nav
                className="flex items-center lg:gap-5 xl:gap-10"
                aria-label="Main navigation"
              >
                {header.navigation?.home && (
                  <DesktopNavigation
                    title={header.navigation.home?.title}
                    link={header.navigation.home?.link}
                  />
                )}
                {header.navigation?.aboutUs && (
                  <DesktopNavigation
                    title={header.navigation.aboutUs?.title}
                    link={header.navigation.aboutUs?.link}
                  />
                )}
                {header.navigation?.services && (
                  <DesktopNavigation
                    title={header.navigation.services?.title}
                    link={header.navigation.services?.link}
                    items={header.navigation.services?.services}
                  />
                )}
                {header.navigation?.industries && (
                  <DesktopNavigation
                    title={header.navigation.industries?.title}
                    link={header.navigation.industries?.link}
                    items={header.navigation.industries?.industries}
                  />
                )}
                {header.navigation?.stories && (
                  <DesktopNavigation
                    title={header.navigation.stories?.title}
                    link={header.navigation.stories?.link}
                  />
                )}
                {header.navigation?.careers && (
                  <DesktopNavigation
                    title={header.navigation.careers?.title}
                    link={header.navigation.careers?.link}
                  />
                )}
              </nav>

              {header.cta && (
                <CTA
                  as="link"
                  href={getCtaHref(header.cta)}
                  newTab={header.cta.link.newTab}
                  label={header.cta.label}
                  variant="primary"
                  className="fade-to-bottom"
                />
              )}
            </div>
            <Menu type="hamburger" />
          </View>
          {megaMenu.open && <MegaMenu />}
        </header>
      </GSAPFade>
      {mobileHeader.open && <MobileHeader header={header} />}
    </>
  );
}
