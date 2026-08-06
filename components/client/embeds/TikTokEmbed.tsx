"use client";

import { useState } from "react";
import type { TikTokEmbedProps } from "@/types/embeds/tiktok.types";

export function TikTokEmbed({ html, title, onLoadEnd }: TikTokEmbedProps) {
  const [embedError, setEmbedError] = useState(false);

  const videoIdMatch = html.match(/data-video-id="(\d+)"/);
  const videoId = videoIdMatch?.[1];

  if (!videoId) {
    console.error("Could not extract TikTok video ID from oEmbed HTML");
    return (
      <div className="w-full rounded-lg bg-red-900/20 p-4 text-red-200">
        <p>Failed to load TikTok video. Video ID not found.</p>
      </div>
    );
  }

  if (embedError) {
    return (
      <div className="flex w-full flex-col items-center gap-2 rounded-lg bg-yellow-900/20 p-4 text-yellow-200">
        <p>TikTok blocked this request (overload protection)</p>
        <button
          type="button"
          onClick={() => setEmbedError(false)}
          className="mt-2 rounded bg-yellow-600 px-4 py-2 text-sm text-white hover:bg-yellow-700"
        >
          Retry
        </button>
      </div>
    );
  }

  const embedSrc = `https://www.tiktok.com/embed/v2/${videoId}`;

  return (
    <div className="flex w-full justify-center rounded-lg">
      <iframe
        src={embedSrc}
        title={title}
        width="100%"
        style={{
          maxHeight: "85dvh",
          minHeight: "85vh",
          border: "none",
        }}
        allow="autoplay; encrypted-media; picture-in-picture; accelerometer; gyroscope; magnetometer"
        allowFullScreen
        loading="lazy"
        onLoad={onLoadEnd}
        onError={() => setEmbedError(true)}
      />
    </div>
  );
}
