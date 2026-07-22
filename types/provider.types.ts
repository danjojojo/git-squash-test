import type { SiteSettings } from "./global.types";

export interface SiteSettingsProviderProps {
  children: React.ReactNode;
  value: SiteSettings;
}

export interface AppProviderProps {
  children: React.ReactNode;
  siteSettings: SiteSettings;
}
