import type { GalleryMarqueeFragmentFragment } from "@/lib/graphql/generated/graphql";

export interface GalleryMarqueeProps {
  data: GalleryMarqueeFragmentFragment;
}

export interface GalleryProps {
  slides: GalleryMarqueeFragmentFragment["gallery"];
}
