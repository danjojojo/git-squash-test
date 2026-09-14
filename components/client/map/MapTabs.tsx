"use client";

import { useGlobal } from "@/contexts/global.context";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { MAP_TAB } from "@/lib/constants/map.constants";
import { useMapPinContext } from "@/contexts/map-pin.context";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { MapTabsProps } from "@/types/sections/map.types";

export function MapTabs({ domesticMap, internationalMap }: MapTabsProps) {
  const { map } = useGlobal();
  const { switchTab } = useMapPinContext();

  const hasNoDomesticMap = map?.mapInfo?.domesticLocations?.length === 0;
  const hasNoInternationalMap =
    map?.mapInfo?.internationalLocations?.length === 0;
  const noDefaultValue = hasNoDomesticMap && hasNoDomesticMap;

  return (
    <Tabs
      defaultValue={
        noDefaultValue
          ? undefined
          : !hasNoDomesticMap
            ? MAP_TAB.DOMESTIC
            : MAP_TAB.INTERNATIONAL
      }
      className="flex h-full w-full flex-col gap-6"
      onValueChange={switchTab}
    >
      <GSAPFade flow="fade-to-top" className="mx-auto">
        <TabsList className="fade-to-top">
          <TabsTrigger value={MAP_TAB.DOMESTIC} disabled={hasNoDomesticMap}>
            Domestic Map
          </TabsTrigger>
          <TabsTrigger
            value={MAP_TAB.INTERNATIONAL}
            disabled={hasNoInternationalMap}
          >
            International Map
          </TabsTrigger>
        </TabsList>
      </GSAPFade>
      <TabsContent value={MAP_TAB.DOMESTIC} className="w-full">
        {domesticMap}
      </TabsContent>
      <TabsContent value={MAP_TAB.INTERNATIONAL} className="w-full">
        {internationalMap}
      </TabsContent>
    </Tabs>
  );
}
