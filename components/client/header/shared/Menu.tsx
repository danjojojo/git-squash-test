"use client";

import { cn } from "@/lib/utils";
import { ListIcon, XIcon } from "@phosphor-icons/react";
import { useHeaderContext } from "@/contexts/header.context";
import type { MenuProps } from "@/types/layout/header.types";

export function Menu({ type }: MenuProps) {
  const { isFilled, toggleMobileHeader } = useHeaderContext();
  return type === "hamburger" ? (
    <button
      type="button"
      aria-label="Open mobile header menu"
      className={cn(
        "focus-visible:ring-ayala-blue flex items-center justify-center rounded p-1 outline-none focus-visible:ring-2 lg:hidden",
        isFilled ? "text-deep-blue" : "text-ac-white"
      )}
      onClick={toggleMobileHeader}
    >
      <ListIcon className="size-6" />
    </button>
  ) : (
    <button
      type="button"
      aria-label="Close navigation menu"
      className="text-deep-blue focus-visible:ring-ayala-blue flex items-center justify-center rounded p-1 outline-none focus-visible:ring-2"
      onClick={toggleMobileHeader}
    >
      <XIcon weight="thin" className="size-6" />
    </button>
  );
}
