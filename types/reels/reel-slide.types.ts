import type { ReelItem } from "@/types/sections/reels.types";

export interface ReelSlideProps {
  reel: ReelItem;
  onPlayClick: (reel: ReelItem) => void;
  toEmbedUrl: (url: string) => { type: "iframe" | "video"; src: string };
  className?: string;
}
