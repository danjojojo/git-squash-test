"use client";

import { useEffect } from "react";
import { useLenis } from "@/contexts/lenis.context";

export function useLockScroll(isElementOpen: boolean | string | null) {
  const { lenis } = useLenis();

  useEffect(() => {
    if (isElementOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      lenis?.stop();
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      lenis?.start();
    }

    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      lenis?.start();
    };
  }, [isElementOpen, lenis]);
}
