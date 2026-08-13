import type {
  MapDomesticLocations,
  MapInternationalLocations,
  MapInternationalLocationsEnum,
} from "@/types/sections/map.types";

export const MAP_TAB = {
  DOMESTIC: "domestic",
  INTERNATIONAL: "international",
} as const;

export const MAP_CONFIG = {
  INTERNATIONAL: {
    REF_WIDTH: 1200,
    REF_HEIGHT: 600,
  },
  DOMESTIC: {
    DESKTOP: {
      REF_WIDTH: 369,
      REF_HEIGHT: 518,
    },
    MOBILE: {
      REF_WIDTH: 375,
      REF_HEIGHT: 518,
    },
  },
};

export const MAP_DOMESTIC_LOCATIONS: MapDomesticLocations = {
  Clark: {
    x: 136,
    y: 122,
  },
  Bacolod: {
    x: 227,
    y: 307,
  },
  Bohol: {
    x: 266,
    y: 342,
  },
};

export const MAP_INTERNATIONAL_LOCATIONS: MapInternationalLocations = {
  Asia: {
    x: 869,
    y: 274,
  },
  Australia: {
    x: 1013,
    y: 452,
  },
  Africa: {
    x: 637,
    y: 471,
  },
  Europe: {
    x: 572,
    y: 191,
  },
  North_America: {
    x: 212,
    y: 210,
  },
  South_America: {
    x: 389,
    y: 414,
  },
};

export const INTERNATIONAL_LOCATIONS_LEFT_POSITION: MapInternationalLocationsEnum[] =
  ["Africa", "Asia", "Australia"];

export const INTERNATIONAL_LOCATIONS_RIGHT_POSITION: MapInternationalLocationsEnum[] =
  ["Europe", "North_America", "South_America"];
