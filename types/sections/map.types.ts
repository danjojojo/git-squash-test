import type {
  Enum_Mapdomesticlocation_Location,
  Enum_Mapinternationallocation_Location,
  MapFragmentFragment,
  ServicesTabsQuery,
} from "@/lib/graphql/generated/graphql";
import {
  PopoverRootActions,
  PopoverRootChangeEventDetails,
} from "@base-ui/react";
import type { ReactNode, RefObject } from "react";

export type MapTypes = "domestic" | "international";

export type MapLocations =
  Enum_Mapdomesticlocation_Location | Enum_Mapinternationallocation_Location;

export interface MapProps {
  data: MapFragmentFragment;
}

export interface MapTabsProps {
  domesticMap: ReactNode;
  internationalMap: ReactNode;
}

export interface MapButtonsProps {
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom: () => void;
  isAtDefaultZoom: boolean;
  isAtMaxZoom: boolean;
  isAtMinZoom: boolean;
  triggerOnMount?: boolean;
}

export interface MapCoordinates {
  x: number;
  y: number;
}

export interface MapPinsProps {
  type: MapTypes;
  referenceWidth?: number;
  referenceHeight?: number;
}

export interface MapPinProps extends MapCoordinates {
  label: string;
  services: MapLocationServices;
  type: MapTypes;
  hasInternationalAgents: boolean;
  referenceWidth?: number;
  referenceHeight?: number;
}

export type MapDomesticLocations = Partial<
  Record<Enum_Mapdomesticlocation_Location, MapCoordinates>
>;

export type MapInternationalLocations = Partial<
  Record<Enum_Mapinternationallocation_Location, MapCoordinates>
>;

export type MapLocationServices = ServicesTabsQuery["services"];

export type MapPinHandlePopoverOpenChange = {
  eventDetails: PopoverRootChangeEventDetails;
  label: string;
  services: MapLocationServices;
  actionsRef: RefObject<PopoverRootActions | null>;
  hasInternationalAgents: boolean;
};

export type MapInternationalLocationsEnum =
  Enum_Mapinternationallocation_Location;
