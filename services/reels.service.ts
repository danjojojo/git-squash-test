import { instagram } from "@/lib/reels/instagram.util";
import { facebook } from "@/lib/reels/facebook.util";
import { tiktok } from "@/lib/reels/tiktok.util";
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
    default:
      return url;
  }
}

export async function enrichReels(
  reels: Array<{ url: string; title: string } | null> | null | undefined,
  platform: ReelPlatform
): Promise<ReelItem[]> {
  const items = (reels ?? []).filter(Boolean) as RawReel[];

  return Promise.all(
    items.map(async (reel) => {
      const [resolvedUrl, metadata] = await Promise.all([
        resolveUrl(reel.url, platform),
        fetchMetadata(reel.url, platform),
      ]);

      return {
        url: resolvedUrl,
        title: reel.title ?? metadata?.title,
        thumbnail: metadata?.thumbnail,
        html: metadata?.html,
        author: metadata?.author,
        canonicalUrl: metadata?.canonicalUrl,
      };
    })
  );
}
