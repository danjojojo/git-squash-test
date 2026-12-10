import type {
  VideosFragmentFragment,
  MediaFragmentFragment,
} from "@/lib/graphql/generated/graphql";

export interface VideoCarouselSectionProps {
  data: VideosFragmentFragment;
}

export interface VideoProps {
  url: string;
  thumbnail?: MediaFragmentFragment | null;
  altText?: string;
}
