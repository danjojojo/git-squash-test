import { FacebookMethods } from "@/types/sections/reels.types";
import { REELS_HEADERS } from "../constants/reels.constants";

export const facebook: FacebookMethods = {
  getHtml: async (url: string) => {
    // Get HTML content
    const res = await fetch(url, {
      headers: {
        ...REELS_HEADERS.FACEBOOK,
      },
      next: { revalidate: 86400 },
    });
    if (!res.ok) return undefined;
    return await res.text();
  },

  getThumbnail: (html: string) => {
    // Extract og:image for thumbnail
    const imageMatch = html.match(
      /<meta\s+property="og:image"\s+content="([^"]+)"/i
    );
    return imageMatch?.[1]?.replace(/&amp;/g, "&");
  },

  getTitle: (html: string) => {
    // Extract og:title to parse title and author
    const ogTitleMatch = html.match(
      /<meta\s+property="og:title"\s+content="([^"]+)"/i
    );
    let title: string | undefined;

    if (ogTitleMatch?.[1]) {
      const ogTitle = ogTitleMatch[1]
        .replace(/&#x[0-9a-f]+;/gi, " ") // Remove HTML entities like &#xb7;
        .trim();

      // Parse format: "stats | title | author"
      const parts = ogTitle.split("|").map((p) => p.trim());
      if (parts.length >= 2) {
        // Last part is author, second-to-last (or all middle parts) is title
        title =
          parts.length > 2
            ? parts.slice(1, -1).join(" | ")
            : parts[parts.length - 2];
      }
    }
    return title;
  },

  getCanonicalUrl: (html: string) => {
    // Extract canonical URL from link tag with rel="canonical"
    const canonicalMatch = html.match(
      /<link\s+rel="alternate"\s+href="([^"]+)"/i
    );
    let canonicalUrl = canonicalMatch?.[1];

    // Extract url parameter from the href and decode it
    if (canonicalUrl) {
      const urlParamMatch = canonicalUrl.match(/[?&]url=([^&]+)/);
      if (urlParamMatch?.[1]) {
        const decodedUrl = decodeURIComponent(urlParamMatch[1]);
        // Extract profile URL: https://www.facebook.com/username
        const profileUrlMatch = decodedUrl.match(
          /(https:\/\/www\.facebook\.com\/[^/]+)/
        );
        canonicalUrl = profileUrlMatch?.[1];
      }
    }
    return canonicalUrl;
  },

  getAuthor: (html: string) => {
    // Extract og:title to parse title and author
    const ogTitleMatch = html.match(
      /<meta\s+property="og:title"\s+content="([^"]+)"/i
    );
    let author: string | undefined;

    if (ogTitleMatch?.[1]) {
      const ogTitle = ogTitleMatch[1]
        .replace(/&#x[0-9a-f]+;/gi, " ") // Remove HTML entities like &#xb7;
        .trim();

      // Parse format: "stats | title | author"
      const parts = ogTitle.split("|").map((p) => p.trim());
      if (parts.length >= 2) {
        // Last part is author, second-to-last (or all middle parts) is title
        author = parts[parts.length - 1];
      }
    }
    return author;
  },

  resolveUrl: async (url: string) => {
    try {
      // Check if this is a share URL that needs resolution
      if (!url.includes("/share/")) {
        return url;
      }
      // Follow redirects to get the actual reel URL
      const res = await fetch(url, {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        },
        redirect: "follow",
        next: { revalidate: 86400 },
      });
      return res.url;
    } catch {
      return url;
    }
  },
};
