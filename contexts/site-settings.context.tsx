"use client";

import { createContext, useContext } from "react";
import type { SiteSettingsQuery } from "@/lib/graphql/generated/graphql";

type SiteSettings = SiteSettingsQuery["siteSetting"];

const SiteSettingsContext = createContext<SiteSettings>(null);

export function SiteSettingsProvider({
  value,
  children,
}: {
  value: SiteSettings;
  children: React.ReactNode;
}) {
  return (
    <SiteSettingsContext.Provider value={value}>
      {children}
    </SiteSettingsContext.Provider>
  );
}

export function useSiteSettings() {
  return useContext(SiteSettingsContext);
}
