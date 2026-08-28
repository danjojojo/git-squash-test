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
  // ILOCOS REGION
  Dagupan: {
    x: 128,
    y: 113,
  },

  // CENTRAL LUZON
  Clark: {
    x: 136,
    y: 122,
  },
  San_Fernando: {
    x: 135,
    y: 145,
  },
  Subic: {
    x: 124,
    y: 154,
  },
  Bustos: {
    x: 150,
    y: 144,
  },
  Pulilan: {
    x: 145,
    y: 147,
  },

  // METRO MANILA
  Taguig: {
    x: 154,
    y: 160,
  },
  Paranaque: {
    x: 147,
    y: 162,
  },
  Muntinlupa: {
    x: 150,
    y: 171,
  },

  // CALABARZON
  Binan: {
    x: 158,
    y: 170,
  },
  Silang: {
    x: 153,
    y: 179,
  },
  Calamba: {
    x: 163,
    y: 181,
  },

  // BICOL REGION
  Canaman: {
    x: 228,
    y: 203,
  },
  Naga: {
    x: 237,
    y: 202,
  },
  Legazpi: {
    x: 253,
    y: 215,
  },

  // MIMAROPA
  Puerto_Princesa: {
    x: 65,
    y: 343,
  },

  // VISAYAS
  Kalibo: {
    x: 202,
    y: 275,
  },
  Roxas: {
    x: 218,
    y: 277,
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
    x: 229,
    y: 303,
  },
  Bacolod: {
    x: 227,
    y: 307,
  },
  Mandaue: {
    x: 259,
    y: 317,
  },
  Lapu_Lapu: {
    x: 256,
    y: 321,
  },
  Tagbiliran: {
    x: 259,
    y: 348,
  },
  Tacloban: {
    x: 297,
    y: 287,
  },
  Calbayog: {
    x: 278,
    y: 254,
  },

  // MINDANAO
  Cagayan_De_Oro: {
    x: 271,
    y: 391,
  },
  Zamboanga: {
    x: 188,
    y: 444,
  },
  Panabo: {
    x: 320,
    y: 432,
  },
  Davao: {
    x: 317,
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

export const INTERNATIONAL_LOCATIONS_LEFT_POSITION: MapInternationalLocationsEnum[] =
  ["Africa", "Asia", "Australia"];

export const INTERNATIONAL_LOCATIONS_RIGHT_POSITION: MapInternationalLocationsEnum[] =
  ["Europe", "North_America", "South_America"];
