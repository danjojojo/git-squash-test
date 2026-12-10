"use client";

import { GlobalContext } from "@/contexts/global.context";
import type { GlobalProviderProps } from "@/types/provider.types";

export function GlobalProvider({ value, children }: GlobalProviderProps) {
  return (
    <GlobalContext.Provider value={value}>{children}</GlobalContext.Provider>
  );
}
