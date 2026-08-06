"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import type { MegaMenuType } from "../types/layout/header.types";

export function useHeader(transparent: boolean) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<MegaMenuType | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSub, setMobileSub] = useState<MegaMenuType | null>(null);

  useEffect(() => {
    if (!transparent) return;
    const onScroll = () => setScrolled(window.scrollY > 0);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [transparent]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenMenu(null);
      setMobileMenuOpen(false);
      setMobileSub(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileMenuOpen(false);
    setMobileSub(null);
  }, [pathname]);

  const toggleMenu = useCallback(
    (type: MegaMenuType) =>
      setOpenMenu((prev) => (prev === type ? null : type)),
    []
  );

  return {
    isFilled: !transparent || scrolled || openMenu !== null,
    openMenu,
    setOpenMenu,
    mobileMenuOpen,
    setMobileMenuOpen,
    mobileSub,
    setMobileSub,
    toggleMenu,
    pathname,
  };
}
