import { resolveMediaUrl } from "@/lib/url.util";
import type { CutoutTextLightTrailProps } from "@/types/blocks/cutout-text-light-trail.types";
import Image from "next/image";

export function CutoutTextLightTrailBlock({ data }: CutoutTextLightTrailProps) {
  if (!data) return null;

  const { cutoutImage, text } = data;

  return (
    <section className="bg-light-blue relative w-full h-full overflow-hidden">
      <div className="mx-auto flex max-w-[1440px] flex-col-reverse gap-6 pt-10 lg:flex-row lg:pt-20">
        {cutoutImage?.url && (
          <Image
            src={resolveMediaUrl(cutoutImage.url)}
            alt={text?.title || "Cutout Text Light Trail Block"}
            width={710}
            height={515}
            className="h-auto w-full object-cover max-w-[710px]"
          />
        )}
        <div className="my-auto flex h-full flex-col gap-4 px-4 lg:px-0">
          <h2 className="lg:desktop-heading-m mobile-heading-m text-deep-blue">
            {text?.title}
          </h2>
          <p className="lg:desktop-label-s mobile-label-s text-charcoal-gray w-full lg:max-w-[554px]">
            {text?.subtitle}
          </p>
        </div>
        <div className="absolute bottom-[-50px] left-1/2 h-[207px] w-screen -translate-x-1/2 lg:bottom-[-246px] lg:h-[468px] lg:w-[1174px]">
          <Image
            src="/assets/light_trail.png"
            alt="Light trail"
            fill
            className="object-cover lg:object-contain"
          />
        </div>
      </div>
    </section>
  );
}
