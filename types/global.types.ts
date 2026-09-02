import type {
  SiteSettingsQuery,
  MapQuery,
  SocialsQuery,
  ContactInfoQuery,
  CookieConsentQuery,
} from "@/lib/graphql/generated/graphql";

export type SiteSettings = SiteSettingsQuery["siteSetting"];
export type Map = MapQuery;
export type Socials = SocialsQuery["social"];
export type ContactInfo = ContactInfoQuery["contactInfo"];
export type CookieConsent = CookieConsentQuery["cookieConsent"];
