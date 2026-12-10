"use client";

import { createContext, useContext } from "react";
import { useMapPin, useMapDomesticFilter } from "@/hooks/useMap";

export type MapPinContextType = ReturnType<typeof useMapPin> &
  ReturnType<typeof useMapDomesticFilter>;

export const MapPinContext = createContext<MapPinContextType | null>(null);

export function useMapPinContext() {
  const context = useContext(MapPinContext);
  if (context === null) {
    throw new Error("useMapPinContext must be used within MapPinProvider");
  }
  return context;
}
