"use client";

import { useIsMobile } from "@/hooks/useIsMobile";
import { LocationServicesDrawer } from "./LocationServicesDrawer";
import { LocationServicesCard } from "./LocationServicesCard";

export function LocationServices() {
  const { isMobile } = useIsMobile();

  if (isMobile === null) return null;

  return isMobile ? <LocationServicesDrawer /> : <LocationServicesCard />;
}
