import { Videos } from "@/components/client/section/Videos";
import type { VideoCarouselSectionProps } from "@/types/sections/videos.types";

export function VideosSection({ data }: VideoCarouselSectionProps) {
  return <Videos data={data} />;
}
