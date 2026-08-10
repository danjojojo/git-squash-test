import { ReelMethods } from "@/types/sections/reels.types";
import { REELS_HEADERS } from "../constants/reels.constants";

export const instagram: ReelMethods = {
  getHtml: async (url: string) => {
    // Get HTML content
    const res = await fetch(url, {
      headers: {
        ...REELS_HEADERS.INSTAGRAM,
      },
      next: { revalidate: 86400 },
    });
    if (!res.ok) return undefined;
    return await res.text();
  },

  getThumbnail: (html: string) => {
    // Extract thumbnail from href attribute
    const regexPattern = new RegExp(
      process.env.NEXT_PUBLIC_INSTAGRAM_MATCHER!,
      "i"
    );
    const hrefMatch = html.match(regexPattern);
    return hrefMatch?.[1]?.replace(/&amp;/g, "&");
  },

  getTitle: (html: string) => {
    // Format: "likes, comments - username on date: "title". "
    // Extract content between quotes
    const descriptionMatch = html.match(
      /<meta\s+property="og:description"\s+content="([^"]+)"/i
    );
    let title: string | undefined;

    if (descriptionMatch?.[1]) {
      const description = descriptionMatch[1].replace(/&quot;/g, '"');
      const titleMatch = description.match(/"([^"]+)"/);
      title = titleMatch?.[1];
    }
    return title;
  },

  getCanonicalUrl: (html: string) => {
    const urlMatch = html.match(
      /<meta\s+property="og:url"\s+content="([^"]+)"/i
    );
    let canonicalUrl = urlMatch?.[1];

    if (canonicalUrl) {
      // Extract only the profile URL: https://www.instagram.com/username
      const profileUrlMatch = canonicalUrl.match(
        /(https:\/\/www\.instagram\.com\/[^/]+)/
      );
      canonicalUrl = profileUrlMatch?.[1];
    }
    return canonicalUrl;
  },

  getAuthor: (html: string) => {
    const urlMatch = html.match(
      /<meta\s+property="og:url"\s+content="([^"]+)"/i
    );
    let canonicalUrl = urlMatch?.[1];
    let author: string | undefined;

    if (canonicalUrl) {
      // Extract username from URL: https://www.instagram.com/username/reel/...
      const authorMatch = canonicalUrl.match(/instagram\.com\/([^/]+)/);
      author = authorMatch?.[1];
    }
    return author;
  },
};
