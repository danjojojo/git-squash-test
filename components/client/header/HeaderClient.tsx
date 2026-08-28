"use client";

import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { MegaMenu } from "./MegaMenu";
import { MobileMenu } from "./MobileMenu";
import { useHeader } from "@/hooks/useHeader";
import { CTA } from "@/components/shared/CTA";
import { usePathname } from "next/navigation";
import { View } from "@/components/layout/View";
import { resolveMediaUrl } from "@/lib/url.util";
import { useLockScroll } from "@/hooks/useLockScroll";
import { useGlobal } from "@/contexts/global.context";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { CaretDownIcon, CaretUpIcon, ListIcon } from "@phosphor-icons/react";
import type {
  HeaderClientProps,
  NavPage,
  MegaMenuType,
  NavServiceItem,
  NavIndustryItem,
} from "@/types/layout/header.types";

export function HeaderClient({
  header,
  services,
  industries,
}: HeaderClientProps) {
  const { siteSettings } = useGlobal();
  const path = usePathname();
  const mustBeTransparent = (path && path.split("/")[1] === "") || false;

  const {
    isFilled,
    openMenu,
    setOpenMenu,
    mobileMenuOpen,
    setMobileMenuOpen,
    mobileSub,
    setMobileSub,
    toggleMenu,
    pathname,
  } = useHeader(mustBeTransparent);

  useLockScroll(openMenu);

  const safePages = (header.pages?.filter(Boolean) ?? []) as NavPage[];
  const safeServices = (services?.filter(Boolean) ?? []) as NavServiceItem[];
  const safeIndustries = (industries?.filter(Boolean) ??
    []) as NavIndustryItem[];

  const logoSrc = isFilled
    ? header.logoColored
      ? resolveMediaUrl(header.logoColored.url)
      : null
    : header.logoLight
      ? resolveMediaUrl(header.logoLight.url)
      : null;
  const logoAlt = isFilled
    ? (header.logoColored?.alternativeText ?? "AC Logistics")
    : (header.logoLight?.alternativeText ?? "AC Logistics");

  const megaMenuItems = openMenu === "Services" ? safeServices : safeIndustries;
  const megaMenuPage = safePages.find(
    (p) =>
      p.headerMegaMenu?.hasDropdownMenu && p.headerMegaMenu.content === openMenu
  );

  const ctaHref = header.cta
    ? header.cta.link.redirectionType === "Page" && header.cta.link.page?.slug
      ? `/${header.cta.link.page.slug}`
      : (header.cta.link.url ?? "#")
    : "#";

  return (
    <>
      {openMenu && (
        <div
          className="fixed inset-0 z-30"
          aria-hidden="true"
          onClick={() => setOpenMenu(null)}
        />
      )}

      <GSAPFade
        flow="fade-to-bottom"
        delay={mustBeTransparent ? 0.8 : 0}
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
            <Link
              href="/"
              aria-label="AC Logistics home"
              className="fade-to-bottom flex shrink-0 items-center"
            >
              {logoSrc ? (
                <Image
                  src={logoSrc}
                  alt={logoAlt}
                  width={200}
                  height={63}
                  className="h-[63px] w-auto object-contain max-lg:h-10"
                />
              ) : (
                <span
                  className={cn(
                    "universal-button-l",
                    isFilled ? "text-deep-blue" : "text-ac-white"
                  )}
                >
                  AC Logistics
                </span>
              )}
            </Link>

            {/* Desktop: nav links + CTA grouped right */}
            <div className="hidden items-center lg:flex lg:gap-5 xl:gap-10">
              <nav
                className="flex items-center lg:gap-5 xl:gap-10"
                aria-label="Main navigation"
              >
                {safePages.map((page) => {
                  const menuType = page.headerMegaMenu?.content as
                    MegaMenuType | undefined;
                  const hasDropdown =
                    page.headerMegaMenu?.hasDropdownMenu && menuType;
                  const active =
                    openMenu === menuType || pathname === `/${page.slug}`;
                  const linkClass = cn(
                    "relative flex items-center gap-1 universal-button-l capitalize rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ayala-blue",
                    active
                      ? "text-ayala-blue"
                      : isFilled
                        ? "text-deep-blue"
                        : "text-ac-white"
                  );
                  const underline = active && (
                    <span
                      aria-hidden="true"
                      className="bg-ayala-blue absolute right-0 -bottom-1 left-0 h-0.5 rounded-full"
                    />
                  );

                  return (
                    <div key={page.slug} className="fade-to-bottom relative">
                      {hasDropdown ? (
                        <button
                          type="button"
                          onClick={() => toggleMenu(menuType!)}
                          aria-expanded={openMenu === menuType}
                          aria-haspopup="true"
                          className={linkClass}
                        >
                          <span className="line-clamp-1">{page.title}</span>
                          {openMenu === menuType ? (
                            <CaretUpIcon className="size-6 shrink-0" />
                          ) : (
                            <CaretDownIcon className="size-6 shrink-0" />
                          )}
                          {underline}
                        </button>
                      ) : (
                        <Link
                          href={`/${siteSettings?.homepage?.slug === page.slug ? "/" : page.slug}`}
                          className={linkClass}
                        >
                          <span className="line-clamp-1">{page.title}</span>
                          {underline}
                        </Link>
                      )}
                    </div>
                  );
                })}
              </nav>

              {header.cta && (
                <CTA
                  as="link"
                  href={ctaHref}
                  newTab={header.cta.link.newTab}
                  label={header.cta.label}
                  variant="primary"
                  className="fade-to-bottom"
                />
              )}
            </div>

            {/* Mobile: hamburger */}
            <button
              type="button"
              aria-label="Open navigation menu"
              className={cn(
                "focus-visible:ring-ayala-blue flex items-center justify-center rounded p-1 outline-none focus-visible:ring-2 lg:hidden",
                isFilled ? "text-deep-blue" : "text-ac-white"
              )}
              onClick={() => {
                setMobileMenuOpen(true);
                setMobileSub(null);
              }}
            >
              <ListIcon className="size-6" />
            </button>
          </View>

          {openMenu && (
            <MegaMenu
              openMenu={openMenu}
              megaMenuPage={megaMenuPage}
              megaMenuItems={megaMenuItems}
              onClose={() => setOpenMenu(null)}
            />
          )}
        </header>
      </GSAPFade>

      {mobileMenuOpen && (
        <MobileMenu
          header={header}
          pages={safePages}
          services={safeServices}
          industries={safeIndustries}
          mobileSub={mobileSub}
          setMobileSub={setMobileSub}
          onClose={() => setMobileMenuOpen(false)}
          pathname={pathname}
        />
      )}
    </>
  );
}
