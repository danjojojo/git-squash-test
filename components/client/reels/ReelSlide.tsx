"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { Play } from "lucide-react";
import { decodeHtmlEntities } from "@/lib/html.util";
import type { ReelPlatform } from "@/types/sections/reels.types";
import type { ReelSlideProps } from "@/types/reels/reel-slide.types";

export function ReelSlide({
  reel,
  onPlayClick,
  toEmbedUrl,
  className,
}: ReelSlideProps) {
  const getPlatformIcon = (platform: ReelPlatform): string => {
    const iconMap = {
      facebook: "/icons/facebook_square.webp",
      instagram: "/icons/instagram_square.webp",
      tiktok: "/icons/tiktok_square.webp",
      youtube: "/icons/youtube_square.webp",
    };
    return iconMap[platform];
  };

  return (
    <div
      className={cn(
        className,
        "flex w-[325px] flex-col overflow-hidden last:pr-4 lg:last:pr-0"
      )}
    >
      {/* Video thumbnail area */}
      <div className="relative h-[578px] overflow-hidden bg-black">
        {reel.thumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={reel.thumbnail}
            alt={reel.title}
            className="size-full object-cover"
          />
        ) : toEmbedUrl(reel.url).type === "video" ? (
          <video
            src={reel.url}
            className="size-full object-cover"
            preload="metadata"
            muted
            playsInline
          />
        ) : (
          <div className="bg-deep-blue/80 size-full" />
        )}
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/20" />
        {/* Play button */}
        <button
          type="button"
          onClick={() => onPlayClick(reel)}
          aria-label={`Play reel: ${decodeHtmlEntities(reel.title)}`}
          className="absolute top-1/2 left-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white transition-transform hover:scale-110"
        >
          <Play size={32} className="text-ayala-blue ml-0.5" strokeWidth={1} />
        </button>
      </div>
      {/* Card footer */}
      <div className="flex flex-col gap-3 p-4">
        {reel.author && reel.canonicalUrl ? (
          <Link
            href={reel.canonicalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 transition-colors"
          >
            <img
              src={getPlatformIcon(reel.platform)}
              alt={`${reel.platform} icon`}
              className="size-[34.4px] flex-shrink-0"
            />
            <span className="universal-overline text-ac-white hover:text-white/80">
              {`@${reel.author}`}
            </span>
          </Link>
        ) : (
          <p className="universal-overline text-ac-white">@ACLOGISTICS</p>
        )}

        <p className="lg:desktop-label-s mobile-label-s text-ac-white line-clamp-3">
          {decodeHtmlEntities(reel.title)}
        </p>
      </div>
    </div>
  );
}
