"use client";

import { View } from "@/components/layout/View";
import { useGlobal } from "@/contexts/global.context";
import { PhilippineMap } from "../maps/PhilippineMap";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { useMapPinContext } from "@/contexts/map-pin.context";
import { LocationServices } from "../service-content/LocationServices";
import { FeaturedServicesCard } from "../service-content/FeaturedServicesCard";

export function DomesticMap() {
  const { map } = useGlobal();
  const { currentLocation } = useMapPinContext();

  if (!map || !map?.mapInfo?.domesticLocations) return null;

  const { mapGuide } = map.mapInfo;
  const { domesticMapGuide } = mapGuide;

  return (
    <View className="relative flex h-full w-full flex-col items-center justify-center gap-16">
      <GSAPFade flow="fade-to-top">
        <p className="fade-to-top universal-body-l text-charcoal-gray max-w-[900px] px-4 text-center lg:px-0">
          {domesticMapGuide}
        </p>
      </GSAPFade>
      <div className="relative flex h-full w-full flex-col items-center justify-center gap-10 lg:flex-col lg:gap-5 xl:flex-row">
        <PhilippineMap />
        <div className="flex h-auto w-full flex-1 flex-col items-center justify-center px-4 lg:px-0">
          {currentLocation ? <LocationServices /> : <FeaturedServicesCard />}
        </div>
      </div>
    </View>
  );
}
