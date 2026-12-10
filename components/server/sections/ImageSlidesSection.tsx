import { ImageSlides } from "@/components/client/section/ImageSlides";
import { ImageSlidesSectionProps } from "@/types/sections/image-slides.types";

export function ImageSlidesSection({ data }: ImageSlidesSectionProps) {
  return <ImageSlides data={data} />;
}
