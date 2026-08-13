"use client";

import { youtube } from "@/lib/reels/youtube.util";

interface YouTubeEmbedProps {
  url: string;
  title: string;
  onLoadEnd: () => void;
}

export function YouTubeEmbed({ url, title, onLoadEnd }: YouTubeEmbedProps) {
  const videoId = youtube.extractVideoId(url);

  if (!videoId) {
    return null;
  }

  const embedSrc = youtube.getEmbedUrl(videoId);

  return (
    <iframe
      src={embedSrc}
      title={title}
      className="w-full rounded-lg"
      style={{ maxHeight: "85dvh", minHeight: "85dvh", aspectRatio: "16/9" }}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
      loading="lazy"
      onLoad={onLoadEnd}
    />
  );
}
