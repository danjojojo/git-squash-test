import type { ReelPlatform, SocialPlatform } from "@/types/sections/reels.types";

export const REELS_HEADERS = {
  FACEBOOK: {
    "User-Agent":
      "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
    Accept: "text/html",
  },
  INSTAGRAM: {
    "User-Agent":
      "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
    Accept: "text/html",
  },
  TIKTOK: {
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
  },
};

export const PLATFORM_TABS: Array<{
  key: SocialPlatform;
  label: string;
  iconPath: string;
}> = [
  { key: "facebook", label: "Facebook", iconPath: "/icons/facebook.webp" },
  { key: "instagram", label: "Instagram", iconPath: "/icons/instagram.webp" },
  { key: "tiktok", label: "TikTok", iconPath: "/icons/tiktok.webp" },
];
