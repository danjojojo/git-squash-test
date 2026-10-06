import type {
  MapLocations,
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
  // ILOCOS REGION
  Dagupan: {
    x: 122,
    y: 112,
  },

  // CENTRAL LUZON
  Clark: {
    x: 132,
    y: 138,
  },
  San_Fernando: {
    x: 138,
    y: 145,
  },
  Subic: {
    x: 121,
    y: 159,
  },
  Bustos: {
    x: 147,
    y: 146,
  },
  Pulilan: {
    x: 145,
    y: 149,
  },

  // METRO MANILA
  Taguig: {
    x: 151,
    y: 169,
  },
  Paranaque: {
    x: 149,
    y: 171,
  },
  MCX_Muntinlupa: {
    x: 150,
    y: 174,
  },

  // CALABARZON
  Binan: {
    x: 152,
    y: 176,
  },
  Silang: {
    x: 148,
    y: 182,
  },
  Calamba: {
    x: 159,
    y: 182,
  },

  // BICOL REGION
  Canaman: {
    x: 228,
    y: 203,
  },
  Naga: {
    x: 232,
    y: 204,
  },
  Legazpi: {
    x: 251,
    y: 215,
  },

  // MIMAROPA
  Puerto_Princesa: {
    x: 60,
    y: 343,
  },

  // VISAYAS
  Kalibo: {
    x: 202,
    y: 276,
  },
  Roxas: {
    x: 217,
    y: 281,
  },
  La_Paz: {
    x: 210,
    y: 306,
  },
  Cabatuan: {
    x: 207,
    y: 300,
  },
  Silay: {
    x: 225,
    y: 303,
  },
  Bacolod: {
    x: 222,
    y: 309,
  },
  Mandaue: {
    x: 259,
    y: 317,
  },
  Lapu_Lapu: {
    x: 256,
    y: 321,
  },
  Tagbilaran: {
    x: 259,
    y: 348,
  },
  Tacloban: {
    x: 297,
    y: 289,
  },
  Calbayog: {
    x: 278,
    y: 254,
  },

  // MINDANAO
  Cagayan_De_Oro: {
    x: 281,
    y: 389,
  },
  Zamboanga: {
    x: 188,
    y: 444,
  },
  Panabo: {
    x: 322,
    y: 436,
  },
  Davao: {
    x: 320,
    y: 442,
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

export const MAP_LOCATION_LABEL_OVERRIDES: Record<string, string> = {
  MCX_Muntinlupa: "MCX-Muntinlupa",
} satisfies Partial<Record<MapLocations, string>>;

export const INTERNATIONAL_LOCATIONS_LEFT_POSITION: MapInternationalLocationsEnum[] =
  ["Africa", "Asia", "Australia"];

export const INTERNATIONAL_LOCATIONS_RIGHT_POSITION: MapInternationalLocationsEnum[] =
  ["Europe", "North_America", "South_America"];
