"use client";

import { HeaderContext } from "@/contexts/header.context";
import { useHeader } from "@/hooks/useHeader";
import type { HeaderProviderProps } from "@/types/provider.types";

export function HeaderProvider({ children }: HeaderProviderProps) {
  const value = useHeader();

  return (
    <HeaderContext.Provider value={value}>{children}</HeaderContext.Provider>
  );
}
