import type { ReelsFragmentFragment } from "@/lib/graphql/generated/graphql";

export interface ReelsSectionProps {
  data: ReelsFragmentFragment;
}

export interface ReelItem {
  url: string;
  title: string;
  thumbnail?: string;
  html?: string;
  author?: string;
  canonicalUrl?: string;
  platform: ReelPlatform;
}

export interface ReelsClientProps {
  text: ReelsFragmentFragment["text"];
  reels: ReelItem[];
}

export type ReelPlatform = "facebook" | "instagram" | "tiktok" | "youtube";

// Social media platforms that have social links (excludes youtube which is only for embeds)
export type SocialPlatform = "facebook" | "instagram" | "tiktok";

export interface RawReel {
  url: string;
  title: string;
}

export interface ReelMetadata {
  thumbnail?: string;
  author?: string;
  title?: string;
  canonicalUrl?: string;
}

export interface TikTokReelMetadata extends ReelMetadata {
  html?: string;
}

export interface TikTokOEmbedResponse {
  thumbnail_url?: string;
  html?: string;
  author_name?: string;
  author_url?: string;
  title?: string;
}

export type ResolveUrl = (url: string) => Promise<string>;

export interface ReelMethods {
  getHtml(url: string): Promise<string | undefined>;
  getThumbnail(html: string): string | undefined;
  getTitle(html: string): string | undefined;
  getCanonicalUrl(html: string): string | undefined;
  getAuthor(html: string): string | undefined;
}

export type InstagramMethods = ReelMethods;

export type FacebookMethods = ReelMethods & {
  resolveUrl: ResolveUrl;
};

export type TiktokMethods = {
  getOembed(url: string): Promise<TikTokReelMetadata | undefined>;
} & {
  resolveUrl: ResolveUrl;
};
