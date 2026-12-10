import { FixedImageText } from "@/components/client/blocks/FixedImageText";
import type { FixedImageTextBlockProps } from "@/types/blocks/fixed-image-text.types";

export function FixedImageTextBlock({ data }: FixedImageTextBlockProps) {
  return <FixedImageText data={data} />;
}
