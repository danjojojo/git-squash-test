"use client";

import { MapPin } from "./MapPin";
import {
  MAP_DOMESTIC_LOCATIONS,
  MAP_INTERNATIONAL_LOCATIONS,
} from "@/lib/constants/map.constants";
import { useGlobal } from "@/contexts/global.context";
import { useMapPinContext } from "@/contexts/map-pin.context";
import type { MapPinsProps } from "@/types/sections/map.types";

export function MapPins({ type = "domestic" }: MapPinsProps) {
  const { map } = useGlobal();
  const { filteredDomesticLocations, selectedServices } = useMapPinContext();

  switch (type) {
    case "domestic":
      if (
        map?.mapDomesticServices?.length === 0 ||
        filteredDomesticLocations?.length === 0 ||
        selectedServices.length === 0
      )
        return null;
      return filteredDomesticLocations?.map((domesticLocation, index) => {
        if (
          !domesticLocation?.location ||
          domesticLocation?.services.length === 0
        )
          return null;

        const loc = MAP_DOMESTIC_LOCATIONS[domesticLocation?.location];
        if (!loc) return null;

        return (
          <MapPin
            x={loc.x}
            y={loc.y}
            label={domesticLocation.location}
            services={domesticLocation.services}
            key={index}
            type={type}
            hasInternationalAgents={false}
          />
        );
      });
    case "international":
      return map?.mapInfo?.internationalLocations?.map(
        (internationalLocation, index) => {
          if (
            !internationalLocation?.location ||
            internationalLocation?.services.length === 0
          )
            return null;

          const loc =
            MAP_INTERNATIONAL_LOCATIONS[internationalLocation?.location];
          if (!loc) return null;

          return (
            <MapPin
              x={loc.x}
              y={loc.y}
              label={internationalLocation.location}
              services={internationalLocation.services}
              key={index}
              type={type}
              hasInternationalAgents={
                internationalLocation.hasInternationalAgents
              }
            />
          );
        }
      );
  }
}
