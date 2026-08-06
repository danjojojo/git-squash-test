"use client";

import type { FacebookEmbedProps } from "@/types/embeds/facebook.types";
import { useFacebookSDK } from "@/hooks/useFacebookSDK";

export function FacebookEmbed({ url, onLoadEnd }: FacebookEmbedProps) {
  const containerRef = useFacebookSDK(onLoadEnd, url);

  return (
    <div ref={containerRef} className="flex w-full justify-center">
      <div
        style={{ maxHeight: "85dvh", minHeight: "85vh", aspectRatio: "9/16" }}
        className="fb-video"
        data-href={url}
        data-width="500"
        data-show-text="false"
      />
    </div>
  );
}
