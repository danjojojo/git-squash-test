"use client";

import { useIsMobile } from "@/hooks/useIsMobile";
import { DrawerFilter } from "./DrawerFilter";
import { AccordionFilter } from "./AccordionFilter";

export function Filter() {
  const { isMobile } = useIsMobile();

  if (isMobile === null) return null;

  return isMobile ? <DrawerFilter /> : <AccordionFilter />;
}
