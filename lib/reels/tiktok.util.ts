import type {
  TiktokMethods,
  TikTokOEmbedResponse,
} from "@/types/sections/reels.types";
import { REELS_HEADERS } from "../constants/reels.constants";

export const tiktok: TiktokMethods = {
  resolveUrl: async (url: string): Promise<string> => {
    try {
      // Resolve short URL to full URL by following redirects
      const res = await fetch(url, {
        headers: {
          ...REELS_HEADERS.TIKTOK,
        },
        redirect: "follow",
        next: { revalidate: 86400 },
      });
      // Extract video ID from resolved URL
      const match = res.url.match(/\/video\/(\d+)/);
      if (match?.[1]) {
        return `https://www.tiktok.com/@ac/video/${match[1]}`;
      }
      return url;
    } catch {
      return url;
    }
  },
  getOembed: async (url: string) => {
    try {
      const actualUrl = await tiktok.resolveUrl(url);
      const oembedUrl = `https://www.tiktok.com/oembed?url=${encodeURIComponent(actualUrl)}`;

      const res = await fetch(oembedUrl, {
        headers: {
          Accept: "application/json",
        },
        next: { revalidate: 86400 },
      });

      if (!res.ok) return undefined;
      const data = (await res.json()) as TikTokOEmbedResponse;

      return {
        thumbnail: data.thumbnail_url,
        html: data.html,
        author: data.author_name,
        canonicalUrl: data.author_url,
        title: data.title,
      };
    } catch (error) {
      console.error(error);
    }
  },
};
