"use client";

import { useGlobal } from "@/contexts/global.context";
import { useMapPinContext } from "@/contexts/map-pin.context";
import { WorldMap } from "../maps/WorldMap";
import { LocationServices } from "../service-content/LocationServices";
import { INTERNATIONAL_LOCATIONS_LEFT_POSITION } from "@/lib/constants/map.constants";
import { Enum_Mapinternationallocation_Location } from "@/lib/graphql/generated/graphql";
import { cn } from "@/lib/utils";
import { GSAPFade } from "@/components/shared/GSAPFade";

export function InternationalMap() {
  const { map } = useGlobal();
  const { currentLocation } = useMapPinContext();

  if (!map || !map?.mapInfo?.internationalLocations) return null;

  const position = currentLocation
    ? INTERNATIONAL_LOCATIONS_LEFT_POSITION.includes(
        currentLocation as Enum_Mapinternationallocation_Location
      )
      ? "left-0"
      : "right-0"
    : "left-0";

  return (
    <div className="flex w-full flex-col items-center justify-center gap-16">
      <GSAPFade flow="fade-to-top" triggerOnMount>
        <p className="fade-to-top universal-body-l text-charcoal-gray max-w-[900px] px-4 text-center lg:px-0">
          {map?.mapInfo?.mapGuide.internationalMapGuide}
        </p>
      </GSAPFade>

      <div className="relative flex w-full flex-col gap-10 lg:flex-row lg:gap-5">
        <WorldMap />

        <div className={cn("absolute top-1/2 -translate-y-1/2", position)}>
          {currentLocation && <LocationServices />}
        </div>
      </div>
    </div>
  );
}
