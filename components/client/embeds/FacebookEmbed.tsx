"use client";

import type { FacebookEmbedProps } from "@/types/embeds/facebook.types";
import { useFacebookSDK } from "@/hooks/useFacebookSDK";

export function FacebookEmbed({ url, onLoadEnd }: FacebookEmbedProps) {
  const containerRef = useFacebookSDK(onLoadEnd, url);

  return (
    <div ref={containerRef} className="flex w-full justify-center">
      <div
        className="fb-video w-auto overflow-hidden object-cover"
        data-href={url}
        data-show-text="false"
      />
    </div>
  );
}
