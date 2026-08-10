import { Overline } from "@/components/shared/Overline";
import type { MapProps } from "@/types/sections/map.types";
import { Map } from "@/components/client/map/Map";

export function MapSection({ data }: MapProps) {
  if (!data) return null;

  const { text } = data;
  return (
    <section className="bg-light-blue w-full">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-center gap-16 py-10 md:px-10 lg:px-10 lg:py-20">
        <div className="flex w-full max-w-[900px] flex-col items-center justify-center gap-6 px-4 lg:px-0">
          <Overline text={text?.overline} variant="dark" />
          <h2 className="lg:desktop-heading-m mobile-heading-m text-deep-blue text-center">
            {text?.title}
          </h2>
          <p className="lg:desktop-label-l mobile-label-l text-charcoal-gray max-w-[800px] text-center">
            {text?.subtitle}
          </p>
        </div>
        <Map />
      </div>
    </section>
  );
}
