import { decode } from "html-entities";
import { tiktok } from "@/lib/reels/tiktok.util";
import { youtube } from "@/lib/reels/youtube.util";
import { facebook } from "@/lib/reels/facebook.util";
import { instagram } from "@/lib/reels/instagram.util";
import type {
  ReelItem,
  ReelPlatform,
  RawReel,
  ReelMetadata,
  TikTokReelMetadata,
} from "@/types/sections/reels.types";

async function fetchInstagramMetadata(
  url: string
): Promise<ReelMetadata | undefined> {
  try {
    const html = await instagram.getHtml(url);
    if (!html) return undefined;

    const thumbnail = instagram.getThumbnail(html);
    const title = instagram.getTitle(html);
    const author = instagram.getAuthor(html);
    const canonicalUrl = instagram.getCanonicalUrl(html);

    return {
      thumbnail,
      author,
      title,
      canonicalUrl,
    };
  } catch {
    return undefined;
  }
}

async function fetchFacebookMetadata(
  url: string
): Promise<ReelMetadata | undefined> {
  try {
    const html = await facebook.getHtml(url);
    if (!html) return undefined;

    const thumbnail = facebook.getThumbnail(html);
    const title = facebook.getTitle(html);
    const author = facebook.getAuthor(html);
    const canonicalUrl = facebook.getCanonicalUrl(html);

    return {
      thumbnail,
      author,
      title,
      canonicalUrl,
    };
  } catch {
    return undefined;
  }
}

async function fetchYouTubeMetadata(
  url: string
): Promise<ReelMetadata | undefined> {
  try {
    const videoId = youtube.extractVideoId(url);
    const data = await youtube.getOEmbed(url);
    const thumbnail = youtube.getThumbnail(videoId);
    if (!data) return undefined;

    return {
      thumbnail,
      author: data.author_name,
      title: data.title,
      canonicalUrl: data.author_url,
    };
  } catch {
    return undefined;
  }
}

async function fetchTiktokOEmbed(
  url: string
): Promise<TikTokReelMetadata | undefined> {
  try {
    const data = await tiktok.getOembed(url);
    if (!data) return undefined;

    return {
      thumbnail: data.thumbnail,
      html: data.html,
      author: data.author,
      canonicalUrl: data.canonicalUrl,
      title: data.title,
    };
  } catch {
    return undefined;
  }
}

async function fetchMetadata(
  url: string,
  platform: ReelPlatform
): Promise<TikTokReelMetadata | undefined> {
  switch (platform) {
    case "facebook":
      return fetchFacebookMetadata(url);
    case "instagram":
      return fetchInstagramMetadata(url);
    case "tiktok":
      return fetchTiktokOEmbed(url);
    case "youtube":
      return fetchYouTubeMetadata(url);
  }
}

async function resolveUrl(
  url: string,
  platform: ReelPlatform
): Promise<string> {
  switch (platform) {
    case "tiktok":
      return await tiktok.resolveUrl(url);
    case "facebook":
      return await facebook.resolveUrl(url);
    case "youtube":
      return await youtube.resolveUrl(url);
    default:
      return url;
  }
}

function detectPlatform(url: string): ReelPlatform {
  if (
    url.includes("tiktok.com") ||
    url.includes("vm.tiktok.com") ||
    url.includes("vt.tiktok.com")
  ) {
    return "tiktok";
  }
  if (
    url.includes("facebook.com") ||
    url.includes("fb.com") ||
    url.includes("fb.watch")
  ) {
    return "facebook";
  }
  if (url.includes("youtube.com") || url.includes("youtu.be")) {
    return "youtube";
  }
  if (url.includes("instagram.com")) {
    return "instagram";
  }
  // Default to instagram if platform cannot be detected
  return "instagram";
}

export async function enrichReels(
  reels: Array<{ url: string; title: string | null } | null> | null | undefined
): Promise<ReelItem[]> {
  const items = (reels ?? []).filter(Boolean) as RawReel[];

  return Promise.all(
    items.map(async (reel) => {
      const platform = detectPlatform(reel.url);
      const [resolvedUrl, metadata] = await Promise.all([
        resolveUrl(reel.url, platform),
        fetchMetadata(reel.url, platform),
      ]);

      const title = reel.title ?? metadata?.title;

      return {
        url: resolvedUrl,
        title: title ? decode(title) : title,
        thumbnail: metadata?.thumbnail,
        html: metadata?.html,
        author: metadata?.author,
        canonicalUrl: metadata?.canonicalUrl,
        platform,
      };
    })
  );
}
