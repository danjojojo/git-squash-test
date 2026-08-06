import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BreadcrumbsProps } from "@/types/shared/breadcrumbs.types";

export function Breadcrumbs({ breadcrumbs }: BreadcrumbsProps) {
  const allCrumbs: BreadcrumbsProps["breadcrumbs"] = [
    { label: "Home", href: "/" },
    ...breadcrumbs,
  ];

  const parent =
    allCrumbs.length >= 2 ? allCrumbs[allCrumbs.length - 2] : allCrumbs[0];

  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className="universal-button-l text-ac-white hidden items-center gap-2 whitespace-nowrap lg:flex lg:px-10 lg:py-8"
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

      <nav className="px-4 py-6 lg:hidden">
        {parent?.href ? (
          <Link
            href={parent.href}
            className="universal-button-l text-ac-white inline-flex items-center gap-1 capitalize transition-opacity hover:opacity-80"
          >
            <ArrowLeft className="size-6 shrink-0" />
            <span>Back to {parent.label}</span>
          </Link>
        ) : (
          <span className="universal-button-l text-ac-white inline-flex items-center gap-1 capitalize opacity-50">
            <ArrowLeft className="size-6 shrink-0" />
            <span>Back to {parent.label}</span>
          </span>
        )}
      </nav>
    </>
  );
}
