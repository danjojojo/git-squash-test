export interface YouTubeOEmbedResponse {
  title?: string;
  author_name?: string;
  author_url?: string;
  thumbnail_url?: string;
  thumbnail_width?: number;
  thumbnail_height?: number;
  html?: string;
  version?: string;
  provider_name?: string;
  type?: string;
  height?: number;
  width?: number;
}

export const youtube = {
  resolveUrl: async (url: string): Promise<string> => {
    try {
      const videoId = youtube.extractVideoId(url);
      if (videoId) {
        return `https://www.youtube.com/watch?v=${videoId}`;
      }
      return url;
    } catch {
      return url;
    }
  },

  getOEmbed: async (url: string): Promise<YouTubeOEmbedResponse | undefined> => {
    try {
      const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`;

      const res = await fetch(oembedUrl, {
        headers: {
          Accept: "application/json",
        },
        next: { revalidate: 86400 },
      });

      if (!res.ok) return undefined;
      const data = (await res.json()) as YouTubeOEmbedResponse;

      return {
        title: data.title,
        author_name: data.author_name,
        author_url: data.author_url
      };
    } catch {
      return undefined;
    }
  },

  extractVideoId: (url: string): string | null => {
    try {
      const parsed = new URL(url);

      // Handle youtube.com/shorts/
      if (
        (parsed.hostname?.includes("youtube.com") ||
          parsed.hostname?.includes("youtu.be")) &&
        parsed.pathname.startsWith("/shorts/")
      ) {
        return parsed.pathname.split("/shorts/")[1];
      }

      // Handle youtu.be/
      if (parsed.hostname?.includes("youtu.be")) {
        return parsed.pathname.slice(1);
      }

      // Handle youtube.com/watch?v=
      const videoId = parsed.searchParams.get("v");
      if (videoId) {
        return videoId;
      }

      return null;
    } catch {
      return null;
    }
  },

  getThumbnail: (videoId: string | null): string => {
    return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  },

  getEmbedUrl: (videoId: string): string => {
    return `https://www.youtube.com/embed/${videoId}`;
  },
};
