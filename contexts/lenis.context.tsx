"use client";

import { createContext, useContext } from "react";
import type Lenis from "lenis";

interface LenisContextType {
  lenis: Lenis | null;
}

export const LenisContext = createContext<LenisContextType | null>(null);

export function useLenis() {
  const context = useContext(LenisContext);
  if (context === null) {
    console.warn("useLenis must be used within a LenisProvider");
    return { lenis: null };
  }
  return context;
}
