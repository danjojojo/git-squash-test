"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { resolveLinkUrl } from "@/lib/url.util";
import { useGlobal } from "@/contexts/global.context";
import { CaretDownIcon } from "@phosphor-icons/react";
import { useHeaderContext } from "@/contexts/header.context";
import type { NavigationProps } from "@/types/layout/header.types";

export function MobileNavigation({ title, link, items }: NavigationProps) {
  const { siteSettings } = useGlobal();
  const { pathname, mobileHeader, toggleMobileMenu, closeMobileHeader } =
    useHeaderContext();

  const linkUrl = resolveLinkUrl(link);
  const homepageSlug = `/${siteSettings?.homepage?.slug}`;
  const active = mobileHeader.menu?.title === title || pathname === linkUrl;

  if (items && items?.length > 0) {
    return (
      <button
        key={linkUrl}
        type="button"
        onClick={() => toggleMobileMenu({ title, menuUrl: linkUrl, items })}
        className="focus-visible:ring-ayala-blue fade-to-top flex w-full items-center justify-between px-4 py-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset"
      >
        <span
          className={cn(
            "universal-button-l capitalize",
            active ? "text-ayala-blue" : "text-deep-blue"
          )}
        >
          {title}
        </span>
        <CaretDownIcon aria-hidden="true" className="text-deep-blue size-6 shrink-0" />
      </button>
    );
  }

  return (
    <Link
      href={homepageSlug === linkUrl ? "/" : linkUrl}
      onClick={closeMobileHeader}
      className={cn(
        "universal-button-l focus-visible:ring-ayala-blue fade-to-top flex items-center px-4 py-4 capitalize outline-none focus-visible:ring-2 focus-visible:ring-inset",
        active ? "text-ayala-blue" : "text-deep-blue"
      )}
    >
      {title}
    </Link>
  );
}
