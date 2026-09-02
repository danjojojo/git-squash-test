"use client";

import { createContext, useContext } from "react";
import type { GlobalProviderProps } from "@/types/provider.types";

export const GlobalContext = createContext<GlobalProviderProps["value"]>(null);

export function useGlobal() {
  const global = useContext(GlobalContext);

  return {
    siteSettings: global?.siteSettings,
    map: global?.map,
    socials: global?.socials,
    contactInfo: global?.contactInfo,
    cookieConsent: global?.cookieConsent
  };
}
