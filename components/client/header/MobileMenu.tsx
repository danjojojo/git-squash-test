"use client";

import {
  ArrowRightIcon,
  ArrowLeftIcon,
  CaretDownIcon,
  XIcon,
} from "@phosphor-icons/react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { CTA } from "@/components/shared/CTA";
import { resolveLinkUrl } from "@/lib/url.util";
import { resolveMediaUrl } from "@/lib/url.util";
import { useLockScroll } from "@/hooks/useLockScroll";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { useGlobal } from "@/contexts/global.context";
import type {
  MobileMenuProps,
  MegaMenuType,
} from "../../../types/layout/header.types";

export function MobileMenu({
  header,
  pages,
  services,
  industries,
  mobileSub,
  setMobileSub,
  onClose,
  pathname,
}: MobileMenuProps) {
  const { siteSettings } = useGlobal();
  // Lock body scroll when menu is open
  useLockScroll(true);

  const subItems = mobileSub === "Services" ? services : industries;
  const subPage = mobileSub
    ? pages.find(
        (p) =>
          p.headerMegaMenu?.hasDropdownMenu &&
          p.headerMegaMenu.content === mobileSub
      )
    : null;

  const ctaHref = header.cta ? resolveLinkUrl(header.cta.link) : "#";

  return (
    <div
      className="bg-ac-white fixed inset-0 z-50 flex flex-col lg:hidden"
      data-lenis-prevent
    >
      {/* Header bar */}
      <div className="flex h-16 shrink-0 items-center px-5 shadow-[0px_2px_4px_rgba(0,0,0,0.08)]">
        <Link
          href="/"
          onClick={onClose}
          aria-label="AC Logistics home"
          className="shrink-0"
        >
          {header.logoColored ? (
            <Image
              src={resolveMediaUrl(header.logoColored.url)}
              alt={header.logoColored.alternativeText ?? "AC Logistics"}
              width={160}
              height={40}
              className="h-10 w-auto object-contain"
            />
          ) : (
            <span className="universal-button-l text-deep-blue">
              AC Logistics
            </span>
          )}
        </Link>
        <div className="flex-1" />
        <button
          type="button"
          aria-label="Close navigation menu"
          className="text-deep-blue focus-visible:ring-ayala-blue flex items-center justify-center rounded p-1 outline-none focus-visible:ring-2"
          onClick={onClose}
        >
          <XIcon weight="thin" className="size-6" />
        </button>
      </div>

      <div className="custom-scrollbar min-h-0 flex-1 overflow-y-auto">
        {mobileSub ? (
          /* ── Sub-menu (services / industries items) ── */
          <>
            <div className="flex items-center gap-3 px-5 pt-6 pb-2">
              <button
                type="button"
                aria-label="Go back"
                onClick={() => setMobileSub(null)}
                className="text-deep-blue focus-visible:ring-ayala-blue outline-none focus-visible:ring-2"
              >
                <ArrowLeftIcon className="size-8" />
              </button>
              <span className="universal-body-s text-deep-blue">Back</span>
            </div>

            <div className="flex flex-col p-3">
              {subPage && (
                <Link
                  href={`/${subPage.slug}`}
                  onClick={onClose}
                  className="bg-ac-white group focus-visible:ring-ayala-blue flex items-center justify-between gap-4 p-4 transition-colors duration-150 outline-none hover:bg-[#f5f7ff] focus-visible:ring-2 focus-visible:ring-inset"
                >
                  <span className="desktop-heading-xxs text-deep-blue min-w-0 flex-1">
                    {subPage?.title ?? mobileSub}
                  </span>
                  <span className="border-ayala-blue text-ayala-blue group-hover:bg-ayala-blue group-hover:text-ac-white flex size-8 flex-none items-center justify-center rounded-full border transition-colors duration-150">
                    <ArrowRightIcon className="size-5" />
                  </span>
                </Link>
              )}
              <GSAPFade
                flow="fade-to-top"
                stagger={0.1}
                className="flex flex-col p-3"
              >
                {subItems.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/${subPage?.slug ? `${subPage.slug}/` : ""}${item.slug}`}
                    onClick={onClose}
                    className="bg-ac-white group focus-visible:ring-ayala-blue fade-to-top flex items-center justify-between gap-4 p-4 transition-colors duration-150 outline-none hover:bg-[#f5f7ff] focus-visible:ring-2 focus-visible:ring-inset"
                  >
                    <span className="desktop-label-m text-deep-blue min-w-0 flex-1 pl-4">
                      {item.title}
                    </span>
                    <span className="border-ayala-blue text-ayala-blue group-hover:bg-ayala-blue group-hover:text-ac-white flex size-8 flex-none items-center justify-center rounded-full border transition-colors duration-150">
                      <ArrowRightIcon className="size-5" />
                    </span>
                  </Link>
                ))}
              </GSAPFade>
            </div>
          </>
        ) : (
          /* ── Main nav links ── */
          <GSAPFade
            flow="fade-to-top"
            stagger={0.1}
            className="flex h-full flex-col justify-between p-3"
          >
            {pages.map((page) => {
              const menuType = page.headerMegaMenu?.content as
                MegaMenuType | undefined;
              const active = pathname === `/${page.slug}`;

              if (page.headerMegaMenu?.hasDropdownMenu && menuType) {
                return (
                  <button
                    key={page.slug}
                    type="button"
                    onClick={() => setMobileSub(menuType)}
                    className="focus-visible:ring-ayala-blue fade-to-top flex w-full items-center justify-between px-4 py-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset"
                  >
                    <span
                      className={cn(
                        "universal-button-l capitalize",
                        active ? "text-ayala-blue" : "text-deep-blue"
                      )}
                    >
                      {page.title}
                    </span>
                    <CaretDownIcon className="text-deep-blue size-6 shrink-0" />
                  </button>
                );
              }

              return (
                <Link
                  key={page.slug}
                  href={`/${siteSettings?.homepage?.slug === page.slug ? "/" : page.slug}`}
                  onClick={onClose}
                  className={cn(
                    "universal-button-l focus-visible:ring-ayala-blue fade-to-top flex items-center px-4 py-4 capitalize outline-none focus-visible:ring-2 focus-visible:ring-inset",
                    active ? "text-ayala-blue" : "text-deep-blue"
                  )}
                >
                  {page.title}
                </Link>
              );
            })}

            {header.cta && (
              <div className="mt-auto px-4 pt-6">
                <CTA
                  as="link"
                  type="Page"
                  href={ctaHref}
                  newTab={header.cta.link.newTab}
                  label={header.cta.label}
                  variant="primary"
                  onClick={onClose}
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
