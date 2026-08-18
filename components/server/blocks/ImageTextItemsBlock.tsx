import { ImageTextItems } from "@/components/client/blocks/ImageTextItems";
import type { ImageTextItemsSectionProps } from "@/types/blocks/image-text-items.types";

export function ImageTextItemsBlock({ data }: ImageTextItemsSectionProps) {
  if (!data) return null;

  return (
    <section className="bg-ac-white w-full overflow-hidden">
      <ImageTextItems data={data} />
    </section>
  );
}
