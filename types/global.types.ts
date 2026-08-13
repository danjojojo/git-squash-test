import type {
  SiteSettingsQuery,
  MapQuery,
  SocialsQuery,
  ContactInfoQuery,
} from "@/lib/graphql/generated/graphql";

export type SiteSettings = SiteSettingsQuery["siteSetting"];
export type Map = MapQuery;
export type Socials = SocialsQuery["social"];
export type ContactInfo = ContactInfoQuery["contactInfo"];
