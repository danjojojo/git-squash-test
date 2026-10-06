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
    DESKTOP: {
      REF_WIDTH: 1200,
      REF_HEIGHT: 600,
    },
    MOBILE: {
      REF_WIDTH: 1200,
      REF_HEIGHT: 600,
    },
  },
  DOMESTIC: {
    DESKTOP: {
      REF_WIDTH: 404,
      REF_HEIGHT: 600,
    },
    MOBILE: {
      REF_WIDTH: 404,
      REF_HEIGHT: 600,
    },
  },
};

// coordinates are Figma top-left positions of a 16x16 pin; add half (8) to get its center
export const PIN_HALF_SIZE = 8;

export const MAP_DOMESTIC_LOCATIONS: MapDomesticLocations = {
  // ILOCOS REGION
  Dagupan: {
    x: 132,
    y: 132,
  },

  // CENTRAL LUZON
  Clark: {
    x: 140,
    y: 162,
  },
  San_Fernando: {
    x: 145,
    y: 169,
  },
  Subic: {
    x: 130,
    y: 181,
  },
  Bustos: {
    x: 159,
    y: 170,
  },
  Pulilan: {
    x: 155,
    y: 175,
  },

  // METRO MANILA
  Taguig: {
    x: 165,
    y: 198,
  },
  Paranaque: {
    x: 163,
    y: 199,
  },
  MCX_Muntinlupa: {
    x: 150,
    y: 174,
  },

  // CALABARZON
  Binan: {
    x: 170,
    y: 205,
  },
  Silang: {
    x: 164,
    y: 212,
  },
  Calamba: {
    x: 176,
    y: 214,
  },

  // BICOL REGION
  Canaman: {
    x: 249,
    y: 234,
  },
  Naga: {
    x: 255,
    y: 235,
  },
  Legazpi: {
    x: 273,
    y: 247,
  },

  // MIMAROPA
  Puerto_Princesa: {
    x: 66,
    y: 400,
  },

  // VISAYAS
  Kalibo: {
    x: 218,
    y: 320,
  },
  Roxas: {
    x: 235,
    y: 324,
  },
  La_Paz: {
    x: 234,
    y: 353,
  },
  Cabatuan: {
    x: 230,
    y: 348,
  },
  Silay: {
    x: 244,
    y: 355,
  },
  Bacolod: {
    x: 243,
    y: 361,
  },
  Mandaue: {
    x: 281,
    y: 371,
  },
  Lapu_Lapu: {
    x: 285,
    y: 372,
  },
  Tagbilaran: {
    x: 281,
    y: 402,
  },
  Tacloban: {
    x: 327,
    y: 336,
  },
  Calbayog: {
    x: 308,
    y: 299,
  },

  // MINDANAO
  Cagayan_De_Oro: {
    x: 310,
    y: 451,
  },
  Zamboanga: {
    x: 205,
    y: 516,
  },
  Panabo: {
    x: 355,
    y: 504,
  },
  Davao: {
    x: 349,
    y: 513,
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
    x: 606,
    y: 204,
  },
  North_America: {
    x: 212,
    y: 210,
  },
  South_America: {
    x: 370,
    y: 414,
  },
  Japan: {
    x: 1015,
    y: 250,
  },
  South_Korea: {
    x: 978,
    y: 250,
  },
  Taiwan: {
    x: 958,
    y: 299,
  },
  Philippines: {
    x: 958,
    y: 330,
  },
  Hong_Kong: {
    x: 933,
    y: 301,
  },
  Macau: {
    x: 930,
    y: 301,
  },
  Vietnam: {
    x: 912,
    y: 332,
  },
  Indonesia: {
    x: 912,
    y: 401,
  },
  Singapore: {
    x: 898,
    y: 373,
  },
  Thailand: {
    x: 886,
    y: 318,
  },
  Malaysia: {
    x: 886,
    y: 353,
  },
  China: {
    x: 882,
    y: 256,
  },
  Bangladesh: {
    x: 855,
    y: 297,
  },
  Nepal: {
    x: 834,
    y: 281,
  },
  Sri_Lanka: {
    x: 824,
    y: 353,
  },
  India: {
    x: 817,
    y: 306,
  },
  Pakistan: {
    x: 788,
    y: 270,
  },
  Israel: {
    x: 672,
    y: 263,
  },
  Finland: {
    x: 644,
    y: 133,
  },
  Denmark: {
    x: 590,
    y: 166,
  },
  Germany: {
    x: 588,
    y: 190,
  },
  Netherlands: {
    x: 572,
    y: 184,
  },
  Belgium: {
    x: 569,
    y: 193,
  },
  France: {
    x: 563,
    y: 212,
  },
  United_Kingdom: {
    x: 548,
    y: 174,
  },
  Argentina: {
    x: 325,
    y: 525,
  },
  United_States: {
    x: 212,
    y: 240,
  },
  Canada: {
    x: 143,
    y: 195,
  },
};

export const MAP_LOCATION_LABEL_OVERRIDES: Record<string, string> = {
  MCX_Muntinlupa: "MCX-Muntinlupa",
} satisfies Partial<Record<MapLocations, string>>;

export const INTERNATIONAL_LOCATIONS_LEFT_POSITION: MapInternationalLocationsEnum[] =
  [
    "Africa",
    "Asia",
    "Australia",
    "Japan",
    "South_Korea",
    "Taiwan",
    "Philippines",
    "Hong_Kong",
    "Macau",
    "Vietnam",
    "Indonesia",
    "Singapore",
    "Malaysia",
    "China",
    "Thailand",
    "India",
    "Bangladesh",
    "Nepal",
    "Sri_Lanka",
    "Pakistan",
    "Israel",
    "Finland",
  ];

export const INTERNATIONAL_LOCATIONS_RIGHT_POSITION: MapInternationalLocationsEnum[] =
  [
    "Europe",
    "North_America",
    "South_America",
    "Denmark",
    "Netherlands",
    "Belgium",
    "France",
    "United_Kingdom",
    "Argentina",
    "United_States",
    "Canada",
  ];
