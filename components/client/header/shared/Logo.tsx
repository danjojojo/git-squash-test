import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { resolveMediaFormatUrl } from "@/lib/url.util";
import { useHeaderContext } from "@/contexts/header.context";
import type { LogoProps } from "@/types/layout/header.types";

export function Logo({ header, type }: LogoProps) {
  const { isFilled, toggleMobileHeader } = useHeaderContext();

  const onDesktop = type === "desktop";

  const logoSrc = onDesktop
    ? isFilled
      ? header.logoColored
        ? resolveMediaFormatUrl(header.logoColored, 'small')
        : null
      : header.logoLight
        ? resolveMediaFormatUrl(header.logoLight, 'small')
        : null
    : header.logoColored
      ? resolveMediaFormatUrl(header.logoColored, 'small')
      : null;

  const logoAlt = isFilled
    ? (header.logoColored?.alternativeText ?? "AC Logistics")
    : (header.logoLight?.alternativeText ?? "AC Logistics");

  return (
    <Link
      href="/"
      aria-label="AC Logistics home"
      onClick={onDesktop ? undefined : toggleMobileHeader}
      className="fade-to-bottom flex shrink-0 items-center"
    >
      {logoSrc ? (
        <Image
          src={logoSrc}
          alt={logoAlt}
          width={onDesktop ? 200 : 160}
          height={onDesktop ? 63 : 40}
          className={cn(
            onDesktop
              ? "h-[63px] w-auto object-contain max-lg:h-10"
              : "h-10 w-auto object-contain"
          )}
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
  );
}
