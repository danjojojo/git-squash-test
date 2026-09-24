"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { resolveLinkUrl } from "@/lib/url.util";
import { useGlobal } from "@/contexts/global.context";
import { useHeaderContext } from "@/contexts/header.context";
import { CaretUpIcon, CaretDownIcon } from "@phosphor-icons/react";
import type { NavigationProps } from "@/types/layout/header.types";

export function DesktopNavigation({ title, link, items }: NavigationProps) {
  const { siteSettings } = useGlobal();
  const { pathname, isFilled, toggleMegaMenu, megaMenu } = useHeaderContext();

  const linkUrl = resolveLinkUrl(link);
  const homepageSlug = `/${siteSettings?.homepage?.slug}`;
  const active = megaMenu.title === title || pathname === linkUrl;

  const linkClass = cn(
    "universal-button-l focus-visible:ring-ayala-blue relative flex items-center gap-1 rounded-full capitalize outline-none focus-visible:ring-2",
    active ? "text-ayala-blue" : isFilled ? "text-deep-blue" : "text-ac-white"
  );

  const underline = (
    <span
      aria-hidden="true"
      className="bg-ayala-blue absolute right-0 -bottom-1 left-0 h-0.5 rounded-full"
    />
  );

  if (items && items?.length > 0) {
    return (
      <button
        type="button"
        onClick={() => toggleMegaMenu({ title, menuUrl: linkUrl, items })}
        aria-expanded={megaMenu.title === title}
        aria-haspopup="true"
        className={linkClass}
      >
        <span className="line-clamp-1">{title}</span>
        {megaMenu.title === title ? (
          <CaretUpIcon aria-hidden="true" className="size-6 shrink-0" />
        ) : (
          <CaretDownIcon aria-hidden="true" className="size-6 shrink-0" />
        )}
        {active && underline}
      </button>
    );
  }

  return (
    <Link
      href={homepageSlug === linkUrl ? "/" : linkUrl}
      target={link?.newTab ? "_blank" : undefined}
      rel={link?.newTab ? "noopener noreferrer" : undefined}
      className={cn(
        "universal-button-l focus-visible:ring-ayala-blue relative flex items-center gap-1 rounded-full capitalize outline-none focus-visible:ring-2",
        active
          ? "text-ayala-blue"
          : isFilled
            ? "text-deep-blue"
            : "text-ac-white"
      )}
    >
      <span className="line-clamp-1">{title}</span>
      {active && underline}
    </Link>
  );
}
