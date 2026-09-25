import type Lenis from "lenis";
import type { ReactNode } from "react";
import type {
  SiteSettings,
  Map,
  ContactInfo,
  Socials,
  CookieConsent,
  GlobalData,
} from "./global.types";

export interface AppProviderProps {
  children: ReactNode;
  globalData: GlobalData;
}

export interface GlobalProviderValue {
  siteSettings: SiteSettings;
  map: Map;
  socials: Socials;
  contactInfo: ContactInfo;
  cookieConsent: CookieConsent;
}

export interface GlobalProviderProps {
  children: ReactNode;
  value: GlobalProviderValue | null;
}

export interface LenisProviderProps {
  children: ReactNode;
}

export interface MapPinProviderProps {
  children: ReactNode;
}

export interface HeaderProviderProps {
  children: ReactNode;
}
