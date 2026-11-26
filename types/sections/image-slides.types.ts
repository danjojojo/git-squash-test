import type { ImageSlidesFragmentFragment } from "@/lib/graphql/generated/graphql";

export interface ImageSlidesSectionProps {
  data: ImageSlidesFragmentFragment;
}

export interface ImageSlidesProps {
  data: Omit<ImageSlidesFragmentFragment, "__typename">;
}
