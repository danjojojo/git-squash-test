"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type {
  ToggleMenu,
  MenuState,
  MobileHeader,
} from "@/types/layout/header.types";

export function useHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState<boolean>(false);
  const transparent = (pathname && pathname.split("/")[1] === "") || false;

  const [megaMenu, setMegaMenu] = useState<MenuState>({
    open: false,
    title: null,
    url: null,
    items: null,
  });

  const [mobileHeader, setMobileHeader] = useState<MobileHeader>({
    open: false,
    menu: {
      open: false,
      title: null,
      url: null,
      items: null,
    },
  });

  const toggleMegaMenu = ({ title, menuUrl, items }: ToggleMenu) => {
    setMegaMenu((prev) => ({
      open: prev.title === title ? !prev.open : true,
      title: prev.title === title ? null : title,
      url: menuUrl,
      items,
    }));
  };

  const toggleMobileHeader = () => {
    setMobileHeader((prev) => ({
      open: !prev.open,
      menu: null,
    }));
  };

  const toggleMobileMenu = ({ title, menuUrl, items }: ToggleMenu) => {
    setMobileHeader((prev) => ({
      open: true,
      menu: {
        open: prev?.menu?.title === title ? !prev.open : true,
        title: prev?.menu?.title === title ? null : title,
        url: menuUrl,
        items,
      },
    }));
  };

  const closeMegaMenu = () => {
    setMegaMenu({
      open: false,
    });
  };

  const closeMobileHeader = () => {
    setMobileHeader({
      open: false,
      menu: null,
    });
  };

  const closeMobileMenu = () => {
    setMobileHeader({
      open: true,
      menu: null,
    });
  };

  const isFilled = !transparent || scrolled || megaMenu.open;

  useEffect(() => {
    if (!transparent) return;
    const onScroll = () => setScrolled(window.scrollY > 0);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [transparent]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      closeMegaMenu();
      if (mobileHeader.menu?.open) {
        closeMobileMenu();
      } else {
        closeMobileHeader();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileHeader]);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMegaMenu({ open: false });
    setMobileHeader({ open: false, menu: null });
  }

  return {
    isFilled,
    pathname,
    megaMenu,
    mobileHeader,
    toggleMegaMenu,
    closeMegaMenu,
    toggleMobileHeader,
    closeMobileHeader,
    toggleMobileMenu,
    closeMobileMenu,
  };
}
