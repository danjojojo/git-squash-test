import type { ReelItem, ReelPlatform } from "@/types/sections/reels.types";

export interface ReelSlideProps {
  reel: ReelItem;
  platform: ReelPlatform;
  onPlayClick: (reel: ReelItem) => void;
  toEmbedUrl: (url: string) => { type: "iframe" | "video"; src: string };
}
