"use client";

import Image from "next/image";
import type { ReelPlatform, ReelItem } from "@/types/sections/reels.types";
import { PLATFORM_TABS } from "@/lib/constants/reels.constants";

interface PlatformTabsProps {
  activePlatform: ReelPlatform;
  onPlatformChange: (platform: ReelPlatform) => void;
  facebookReels: ReelItem[];
  instagramReels: ReelItem[];
  tiktokReels: ReelItem[];
}

export function PlatformTabs({
  activePlatform,
  onPlatformChange,
  facebookReels,
  instagramReels,
  tiktokReels,
}: PlatformTabsProps) {
  const getReelsCount = (platform: ReelPlatform): number => {
    const counts = {
      facebook: facebookReels.length,
      instagram: instagramReels.length,
      tiktok: tiktokReels.length,
    };
    return counts[platform];
  };

  return (
    <div
      className="flex items-center gap-4"
      role="tablist"
      aria-label="Social media platforms"
    >
      {PLATFORM_TABS.map(({ key, label, iconPath }) => {
        const isActive = activePlatform === key;
        const hasReels = getReelsCount(key) > 0;

        if (!hasReels) return null;

        return (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-label={label}
            onClick={() => onPlatformChange(key)}
            className={`flex cursor-pointer items-center justify-center rounded-full transition-colors ${
              isActive && "m-0 border-2 border-white bg-white p-0"
            }`}
          >
            <Image
              src={iconPath}
              alt={label}
              width={48}
              height={48}
              className="size-12"
            />
          </button>
        );
      })}
    </div>
  );
}
