import { Reels } from "@/components/client/section/Reels";
import type { ReelsSectionProps } from "@/types/sections/reels.types";
import { enrichReels } from "@/services/reels.service";

export async function ReelsSection({ data }: ReelsSectionProps) {
  const [facebookReels, instagramReels, tiktokReels] = await Promise.all([
    enrichReels(data.facebookReels, "facebook"),
    enrichReels(data.instagramReels, "instagram"),
    enrichReels(data.tiktokReels, "tiktok"),
  ]);

  return (
    <Reels
      text={data.text}
      facebookReels={facebookReels}
      instagramReels={instagramReels}
      tiktokReels={tiktokReels}
    />
  );
}
