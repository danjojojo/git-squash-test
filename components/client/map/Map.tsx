"use client";

import { MapTabs } from "./MapTabs";
import { DomesticMap } from "./tab-content/DomesticMap";
import { InternationalMap } from "./tab-content/InternationalMap";
import { useGlobal } from "@/contexts/global.context";
import { MapPinProvider } from "@/providers/map-pin.provider";
import { Overline } from "@/components/shared/Overline";
import { MapProps } from "@/types/sections/map.types";
import { GSAPFade } from "@/components/shared/GSAPFade";

export function Map({ data }: MapProps) {
  const { map } = useGlobal();
  const { text } = data;

  if (
    map?.mapInfo?.domesticLocations.length === 0 &&
    map?.mapInfo?.internationalLocations.length === 0
  )
    return (
      <div className="flex w-full flex-col gap-16">
        <p className="universal-body-l text-charcoal-gray text-center">
          No map data available.
        </p>
      </div>
    );

  return (
    <MapPinProvider>
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-center gap-16 py-10 md:px-10 lg:px-10 lg:py-20">
        <GSAPFade flow="fade-to-top">
          <div className="fade-to-top flex w-full max-w-[900px] flex-col items-center justify-center gap-6 px-4 lg:px-0">
            <Overline text={text?.overline} variant="dark" />
            <h2 className="lg:desktop-heading-m mobile-heading-m text-deep-blue text-center">
              {text?.title}
            </h2>
            <p className="lg:desktop-label-l mobile-label-l text-charcoal-gray max-w-[800px] text-center">
              {text?.subtitle}
            </p>
          </div>
        </GSAPFade>

        <div className="flex w-full flex-col items-center justify-center gap-16">
          <MapTabs
            domesticMap={<DomesticMap />}
            internationalMap={<InternationalMap />}
          />
        </div>
      </div>
    </MapPinProvider>
  );
}
