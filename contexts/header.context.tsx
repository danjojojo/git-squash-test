"use client";

import { createContext, useContext } from "react";
import { useHeader } from "@/hooks/useHeader";

export const HeaderContext = createContext<ReturnType<typeof useHeader> | null>(
  null
);

export const useHeaderContext = () => {
  const context = useContext(HeaderContext);
  if (context === null) {
    throw new Error("useHeaderContext must be used inside a provider");
  }
  return context;
};
