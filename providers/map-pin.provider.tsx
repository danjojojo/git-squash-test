"use client";

import { MapPinContext } from "@/contexts/map-pin.context";
import { useMapPin, useMapDomesticFilter } from "@/hooks/useMap";
import type { MapPinProviderProps } from "@/types/provider.types";

export function MapPinProvider({ children }: MapPinProviderProps) {
  const mapPinState = useMapPin();
  const filterState = useMapDomesticFilter();
  const value = { ...mapPinState, ...filterState };
  return (
    <MapPinContext.Provider value={value}>{children}</MapPinContext.Provider>
  );
}
