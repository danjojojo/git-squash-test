import { Reels } from "@/components/client/section/Reels";
import { enrichReels } from "@/services/reels.service";
import type { ReelsSectionProps } from "@/types/sections/reels.types";

export async function ReelsSection({ data }: ReelsSectionProps) {
  if (!data) return null;
  const reels = await enrichReels(data?.reels);

  return <Reels text={data.text} reels={reels} />;
}
