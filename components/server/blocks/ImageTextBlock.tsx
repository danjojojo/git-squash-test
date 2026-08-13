import { ImageTextSectionProps } from "@/types/blocks/image-text.types";
import { ImageText } from "@/components/client/blocks/ImageText";

export function ImageTextBlock({ data }: ImageTextSectionProps) {
  if (!data) return null;

  return <ImageText data={data} />;
}
