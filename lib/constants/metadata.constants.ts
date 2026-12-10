export const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
export const IS_PROD = process.env.NEXT_PUBLIC_APP_ENV === "production";

export const DEFAULT = {
  URL: BASE_URL,
  IMAGE: `${BASE_URL}/visuals/banner.jpg`,
  TITLE: "AC Logistics",
  DESCRIPTION:
    "As a solutions-based logistics company, we deliver excellence in international and domestic logistics to help businesses grow and succeed.",
};
