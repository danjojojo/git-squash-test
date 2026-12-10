import { ImageTextFullImage } from "./image-text/ImageTextFullImage";
import { ImageTextFeaturedImage } from "./image-text/ImageTextFeaturedImage";
import type { ImageTextSectionProps } from "@/types/blocks/image-text.types";

export function ImageText({ data }: ImageTextSectionProps) {
  if (data.imageAsBackground) {
    return <ImageTextFullImage data={data} />;
  }

  return <ImageTextFeaturedImage data={data} />;
}
