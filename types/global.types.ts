import type {
  SiteSettingsQuery,
  MapQuery,
  SocialsQuery,
  ContactInfoQuery,
  CookieConsentQuery,
  GlobalQuery,
} from "@/lib/graphql/generated/graphql";

export type SiteSettings = SiteSettingsQuery["siteSetting"];
export type Map = MapQuery;
export type Socials = SocialsQuery["social"];
export type ContactInfo = ContactInfoQuery["contactInfo"];
export type CookieConsent = CookieConsentQuery["cookieConsent"];
export type GlobalData = GlobalQuery;

export interface StrapiImageFormat {
  ext: string;
  url: string;
  hash: string;
  mime: string;
  name: string;
  path: string | null;
  size: number;
  width: number;
  height: number;
  sizeInBytes: number;
}

export interface StrapiImageFormats {
  large?: StrapiImageFormat;
  medium?: StrapiImageFormat;
  small?: StrapiImageFormat;
  thumbnail?: StrapiImageFormat;
}
