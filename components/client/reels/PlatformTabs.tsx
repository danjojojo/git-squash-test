"use client";

import Image from "next/image";
import Link from "next/link";
import { useGlobal } from "@/contexts/global.context";
import { PLATFORM_TABS } from "@/lib/constants/reels.constants";

export function PlatformTabs() {
  const { socials } = useGlobal();

  return (
    <div
      className="fade-to-top flex items-center gap-4"
      role="group"
      aria-label="Social media platforms"
    >
      {PLATFORM_TABS.map(({ key, label, iconPath }) => {
        const getSocialUrl = () => {
          if (!socials) return "#";
          return socials[key] ?? "#";
        };
        return (
          <Link
            key={key}
            href={getSocialUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="flex cursor-pointer items-center justify-center rounded-full transition-colors"
          >
            <Image
              src={iconPath}
              alt={key}
              width={48}
              height={48}
              className="size-12"
            />
          </Link>
        );
      })}
    </div>
  );
}
