import type { SocialLinksProps } from "@/types/shared/social-links.types";

export const SOCIAL_PLATFORMS: {
  key: keyof SocialLinksProps["socials"];
  label: string;
  icon: string;
}[] = [
  { key: "facebook", label: "Facebook", icon: "/icons/facebook.webp" },
  { key: "instagram", label: "Instagram", icon: "/icons/instagram.webp" },
  { key: "tiktok", label: "TikTok", icon: "/icons/tiktok.webp" },
  { key: "linkedIn", label: "LinkedIn", icon: "/icons/linkedin.webp" },
];
