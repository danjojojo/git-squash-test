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
      style={{
        maxHeight: "578px",
        minHeight: "578px",
        aspectRatio: "9/16",
      }}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
      loading="lazy"
      onLoad={onLoadEnd}
    />
  );
}
