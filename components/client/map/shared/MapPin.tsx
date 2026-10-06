"use client";

import { useRef } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/useIsMobile";
import { getMapLocationLabel } from "@/lib/map.util";
import { PopoverRootActions } from "@base-ui/react";
import { getReferenceValue } from "@/lib/math.util";
import { useTransformEffect } from "react-zoom-pan-pinch";
import { useMapPinContext } from "@/contexts/map-pin.context";
import type { MapPinProps } from "@/types/sections/map.types";
import { MAP_CONFIG, PIN_HALF_SIZE } from "@/lib/constants/map.constants";

export function MapPin({
  x,
  y,
  label,
  services,
  type,
  hasInternationalAgents,
}: MapPinProps) {
  const actionsRef = useRef<PopoverRootActions | null>(null);
  const { isMobile } = useIsMobile();
  const {
    scale,
    setScale,
    handlePopoverOpenChange,
    currentLocation,
    hoveredMapPin,
    setHoveredMapPin,
  } = useMapPinContext();

  useTransformEffect(({ state }) => {
    setScale(state.scale);
  });

  const domesticRefHeight = isMobile
    ? MAP_CONFIG.DOMESTIC.MOBILE.REF_HEIGHT
    : MAP_CONFIG.DOMESTIC.DESKTOP.REF_HEIGHT;
  const domesticRefWidth = isMobile
    ? MAP_CONFIG.DOMESTIC.MOBILE.REF_WIDTH
    : MAP_CONFIG.DOMESTIC.DESKTOP.REF_WIDTH;
  const intlRefHeight = isMobile
    ? MAP_CONFIG.INTERNATIONAL.MOBILE.REF_HEIGHT
    : MAP_CONFIG.INTERNATIONAL.DESKTOP.REF_HEIGHT;
  const intlRefWidth = isMobile
    ? MAP_CONFIG.INTERNATIONAL.MOBILE.REF_WIDTH
    : MAP_CONFIG.INTERNATIONAL.DESKTOP.REF_WIDTH;

  const refHeight = type === "domestic" ? domesticRefHeight : intlRefHeight;
  const refWidth = type === "domestic" ? domesticRefWidth : intlRefWidth;
  const openedPopover = hoveredMapPin === label || currentLocation === label;

  return (
    <Popover
      actionsRef={actionsRef}
      open={openedPopover}
      onOpenChange={(_open, eventDetails) =>
        handlePopoverOpenChange({
          eventDetails,
          label,
          services,
          actionsRef,
          hasInternationalAgents,
        })
      }
    >
      <PopoverTrigger
        className={cn(
          "group ring-ac-white hover:bg-dark-orange bg-ayala-blue absolute z-20 h-4 w-4 cursor-pointer shadow-[0_0_8px_var(--color-ac-gray)] ring-2 transition-transform duration-300 ease-out ring-inset hover:!z-[99] hover:![scale:1.5]",
          openedPopover && "bg-dark-orange !z-[99] !scale-150"
        )}
        aria-label={getMapLocationLabel(label)}
        id={label}
        delay={0}
        onMouseEnter={() => setHoveredMapPin(label)}
        onMouseLeave={() => setHoveredMapPin(null)}
        style={{
          transformOrigin: "center",
          translate: "-50% -50%",
          transform: `scale(${1 / scale})`, 
          top: `${getReferenceValue(y + PIN_HALF_SIZE, refHeight)}%`,
          left: `${getReferenceValue(x + PIN_HALF_SIZE, refWidth)}%`,
        }}
      ></PopoverTrigger>
      <PopoverContent
        side="top"
        className="bg-ac-white border-extra-light-gray text-deep-blue w-fit rounded-none border p-1"
      >
        {getMapLocationLabel(label)}
      </PopoverContent>
    </Popover>
  );
}
