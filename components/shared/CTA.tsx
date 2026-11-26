"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { cva } from "class-variance-authority";
import { handleCTARoute } from "@/lib/route.util";
import { resolveLinkUrl, resolveMediaUrl } from "@/lib/url.util";
import { useGlobal } from "@/contexts/global.context";
import { useDownloadFile } from "@/hooks/useDownloadFile";
import { ArrowRightIcon } from "@phosphor-icons/react";
import type { CtaProps } from "../../types/shared/cta.types";

// ─────────────────────────────────────────────────────────────────────
// Variants map directly to Enum_Componentglobalcta_Variant from the CMS.
//
//  primary   → filled pill  (ayala-blue bg, white text)
//  secondary → outlined pill (ayala-blue border/text)
//  tertiary  → underline text link (no bg, no pill)
// ─────────────────────────────────────────────────────────────────────
const ctaVariants = cva(
  "inline-flex items-center gap-1 capitalize transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-ayala-blue focus-visible:ring-offset-2 disabled:pointer-events-none cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-ayala-blue text-ac-white rounded-full px-6 py-4 hover:bg-dark-blue active:bg-light-blue active:text-ayala-blue disabled:bg-neutral-gray",
        secondary:
          "bg-white border border-ayala-blue text-ayala-blue rounded-full px-6 py-4 hover:bg-light-blue active:bg-ayala-blue active:text-ac-white disabled:border-ac-gray disabled:text-ac-gray",
        tertiary:
          "text-ayala-blue pb-0.5 border-b-2 border-ayala-blue active:border-light-blue disabled:text-ac-gray disabled:border-ac-gray",
      },
      size: {
        large: "universal-button-l [&>svg]:size-6",
        small: "universal-button-s [&>svg]:size-5",
      },
    },
    compoundVariants: [
      // Small pill variants get smaller padding (tertiary stays inline)
      {
        variant: ["primary", "secondary"],
        size: "small",
        class: "px-5 py-2",
      },
    ],
    defaultVariants: {
      variant: "primary",
      size: "large",
    },
  }
);

export function CTA({
  label,
  variant = "primary",
  size = "large",
  showIcon = true,
  className,
  type,
  ...rest
}: CtaProps) {
  const classes = cn(
    ctaVariants({ variant: variant ?? "primary", size }),
    className
  );
  const icon = showIcon ? (
    <ArrowRightIcon className="shrink-0" weight="thin" />
  ) : null;
  const { siteSettings } = useGlobal();
  const { downloadFile, isDownloading } = useDownloadFile();

  if (rest.as === "full") {
    const { data, confirmMessage } = rest;
    const shared = {
      label: label ?? data.label,
      variant,
      size,
      showIcon,
      className,
      type,
    };

    if (data.link.redirectionType === "Download") {
      return data.link.downloadUrl ? (
        <CTA
          {...shared}
          as="download"
          href={resolveMediaUrl(data.link.downloadUrl)}
          confirmMessage={confirmMessage}
        />
      ) : (
        <CTA {...shared} as="button" disabled />
      );
    }

    return (
      <CTA
        {...shared}
        as="link"
        href={resolveLinkUrl(data.link)}
        newTab={data.link.newTab}
      />
    );
  }

  if (rest.as === "download") {
    const {
      href,
      confirmMessage = "Are you sure you want to download the file?",
    } = rest;

    return (
      <a
        href={href}
        download
        target="_blank"
        rel="noopener noreferrer"
        aria-disabled={isDownloading}
        onClick={(event) => {
          event.preventDefault();
          if (isDownloading || !window.confirm(confirmMessage)) return;
          void downloadFile(href);
        }}
        className={cn(classes, isDownloading && "pointer-events-none")}
      >
        <span>{label}</span>
        {icon}
      </a>
    );
  }

  if (rest.as === "link") {
    const newHref = handleCTARoute({
      settings: siteSettings,
      type,
      href: rest.href,
    });

    return (
      <Link
        href={newHref ?? rest.href}
        target={rest.newTab ? "_blank" : undefined}
        rel={rest.newTab ? "noopener noreferrer" : undefined}
        onClick={rest.onClick}
        className={classes}
      >
        <span>{label}</span>
        {icon}
      </Link>
    );
  }

  const {
    htmlType = "button",
    onClick,
    disabled,
  } = rest as Extract<CtaProps, { as?: "button" }>;

  return (
    <button
      type={htmlType}
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      <span>{label}</span>
      {icon}
    </button>
  );
}
