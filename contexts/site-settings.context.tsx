"use client";

import { createContext, useContext } from "react";
import type { SiteSettingsProviderProps } from "../types/provider.types";

const SiteSettingsContext =
  createContext<SiteSettingsProviderProps["value"]>(null);

export function SiteSettingsProvider({
  value,
  children,
}: SiteSettingsProviderProps) {
  return (
    <SiteSettingsContext.Provider value={value}>
      {children}
    </SiteSettingsContext.Provider>
  );
}

export function useSiteSettings() {
  return useContext(SiteSettingsContext);
}
