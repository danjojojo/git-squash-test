"use client";

import { useGlobal } from "@/contexts/global.context";
import { useMapPinContext } from "@/contexts/map-pin.context";
import { PhilippineMap } from "../maps/PhilippineMap";
import { LocationServices } from "../service-content/LocationServices";
import { FeaturedServicesCard } from "../service-content/FeaturedServicesCard";

export function DomesticMap() {
  const { map } = useGlobal();
  const { currentLocation } = useMapPinContext();

  if (!map || !map?.mapInfo?.domesticLocations) return null;

  const { mapGuide } = map.mapInfo;
  const { domesticMapGuide } = mapGuide;

  return (
    <div className="relative flex h-full max-w-[1440px] w-full flex-col items-center justify-center gap-16">
      <p className="universal-body-l text-charcoal-gray max-w-[900px] text-center px-4 lg:px-0">
        {domesticMapGuide}
      </p>
      <div className="relative flex h-full w-full flex-col items-center justify-center gap-10 lg:flex-col lg:gap-5 xl:flex-row">
        <PhilippineMap />
        <div className="flex h-auto flex-col items-center justify-center w-full flex-1 px-4 lg:px-0">
          {currentLocation ? <LocationServices /> : <FeaturedServicesCard />}
        </div>
      </div>
    </div>
  );
}
