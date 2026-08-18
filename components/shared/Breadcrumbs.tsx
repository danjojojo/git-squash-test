import Link from "next/link";
import { GSAPFade } from "./GSAPFade";
import { ArrowLeftIcon } from "@phosphor-icons/react";
import type { BreadcrumbsProps } from "@/types/shared/breadcrumbs.types";

export function Breadcrumbs({ breadcrumbs }: BreadcrumbsProps) {
  const allCrumbs: BreadcrumbsProps["breadcrumbs"] = [
    { label: "Home", href: "/" },
    ...breadcrumbs,
  ];

  const parent =
    allCrumbs.length >= 2 ? allCrumbs[allCrumbs.length - 2] : allCrumbs[0];

  return (
    <>
      <GSAPFade flow="fade-to-top">
        <nav
          aria-label="Breadcrumb"
          className="fade-to-top universal-button-l text-ac-white hidden items-center gap-2 whitespace-nowrap lg:flex lg:px-10 lg:py-8"
        >
          {allCrumbs.map((crumb, i) => {
            const isLast = i === allCrumbs.length - 1;
            return (
              <span key={i} className="flex items-center gap-2">
                {i > 0 && <span className="font-normal opacity-60">/</span>}
                {isLast || !crumb.href ? (
                  <span className={isLast ? "opacity-50" : undefined}>
                    {crumb.label}
                  </span>
                ) : (
                  <Link
                    href={crumb.href}
                    className="transition-opacity hover:opacity-80"
                  >
                    {crumb.label}
                  </Link>
                )}
              </span>
            );
          })}
        </nav>
      </GSAPFade>

      <GSAPFade flow="fade-to-top">
        <nav className="fade-to-top px-4 py-6 lg:hidden">
          {parent?.href ? (
            <Link
              href={parent.href}
              className="universal-button-l text-ac-white inline-flex items-center gap-1 capitalize transition-opacity hover:opacity-80"
            >
              <ArrowLeftIcon className="size-6 shrink-0" weight="thin" />
              <span>Back to {parent.label}</span>
            </Link>
          ) : (
            <span className="universal-button-l text-ac-white inline-flex items-center gap-1 capitalize opacity-50">
              <ArrowLeftIcon className="size-6 shrink-0" weight="thin" />
              <span>Back to {parent.label}</span>
            </span>
          )}
        </nav>
      </GSAPFade>
    </>
  );
}
