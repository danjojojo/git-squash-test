"use client";

import { MapTabs } from "./MapTabs";
import { DomesticMap } from "./tab-content/DomesticMap";
import { InternationalMap } from "./tab-content/InternationalMap";
import { useGlobal } from "@/contexts/global.context";
import { MapPinProvider } from "@/providers/map-pin.provider";

export function Map() {
  const { map } = useGlobal();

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
      <div className="flex w-full flex-col items-center justify-center gap-16">
        <MapTabs
          domesticMap={<DomesticMap />}
          internationalMap={<InternationalMap />}
        />
      </div>
    </MapPinProvider>
  );
}
