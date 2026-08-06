import { GalleryMarquee } from "@/components/shared/GalleryMarquee";
import { Overline } from "@/components/shared/Overline";
import type { GalleryMarqueeProps } from "@/types/blocks/gallery-marquee.types";

export function GalleryMarqueeBlock({ data }: GalleryMarqueeProps) {
  if (!data) return null;

  const { text, gallery } = data;
  return (
    <section className="bg-ayala-blue w-full">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-center pt-10 lg:px-10 lg:pt-20">
        <div className="flex flex-col items-center justify-center gap-6 px-4">
          <Overline text={text?.overline} />
          <h2 className="lg:desktop-heading-m mobile-heading-m text-ac-white max-w-[900px] text-center">
            {text?.title}
          </h2>
        </div>
        <GalleryMarquee slides={gallery} />
      </div>
    </section>
  );
}
