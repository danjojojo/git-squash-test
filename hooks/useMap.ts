"use client";

import { useControls } from "react-zoom-pan-pinch";
import { useGlobal } from "@/contexts/global.context";
import { useState, useEffect, type RefObject } from "react";
import type {
  MapLocationServices,
  MapPinHandlePopoverOpenChange,
} from "@/types/sections/map.types";
import type { PopoverRootActions } from "@base-ui/react";

const ZOOM_STEP = 0.2;

export function useMapZoom() {
  const { zoomIn, zoomOut, resetTransform, state } = useControls();
  const zoomValue = state.scale;

  const handleZoomIn = () => {
    zoomIn(ZOOM_STEP);
  };

  const handleZoomOut = () => {
    zoomOut(ZOOM_STEP);
  };

  const handleResetZoom = () => {
    resetTransform();
  };

  return {
    zoomValue,
    handleZoomIn,
    handleZoomOut,
    handleResetZoom,
    isAtDefaultZoom: false,
    isAtMaxZoom: false,
    isAtMinZoom: false,
  };
}

export function useMapDomesticFilter() {
  const { map } = useGlobal();
  const services = map?.mapDomesticServices;
  const domesticLocations = map?.mapInfo?.domesticLocations;

  const [openItems, setOpenItems] = useState<string[]>(["filter"]);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [domesticFilterDrawerOpen, setDomesticFilterDrawerOpen] =
    useState<boolean>(false);
  const isOpen = openItems.includes("filter");

  const serviceSlugs = services?.map((s) => s?.slug || "");
  const allServicesSelected =
    selectedServices.length === services?.length
      ? serviceSlugs?.every((slug) => selectedServices.includes(slug))
      : false;

  // Initialize all services as selected on mount
  useEffect(() => {
    if (
      services &&
      serviceSlugs &&
      selectedServices.length === 0 &&
      services?.length > 0
    ) {
      selectAllServices(serviceSlugs);
    }
  }, [services?.length]);

  const toggleService = (serviceSlug: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceSlug)
        ? prev.filter((s) => s !== serviceSlug)
        : [...prev, serviceSlug]
    );
  };

  const selectAllServices = (servicesSlugs: string[]) => {
    setSelectedServices(servicesSlugs);
  };

  const deselectAllServices = () => {
    setSelectedServices([]);
  };

  const toggleAllServices = (servicesSlugs: string[]) => {
    if (selectedServices.length === servicesSlugs.length) {
      deselectAllServices();
    } else {
      selectAllServices(servicesSlugs);
    }
  };

  const handleAllServicesChange = () => {
    if (serviceSlugs) toggleAllServices(serviceSlugs);
  };

  const filteredDomesticLocations = domesticLocations?.filter(
    (domesticLocation) => {
      if (!domesticLocation?.services || selectedServices.length === 0)
        return true;

      return domesticLocation.services.some((service) =>
        selectedServices.includes(service?.slug || "")
      );
    }
  );

  return {
    isOpen,
    openItems,
    setOpenItems,
    selectedServices,
    setSelectedServices,
    domesticFilterDrawerOpen,
    setDomesticFilterDrawerOpen,
    toggleService,
    selectAllServices,
    deselectAllServices,
    toggleAllServices,
    allServicesSelected,
    handleAllServicesChange,
    filteredDomesticLocations,
  };
}

export function useMapPin(actionsRef?: RefObject<PopoverRootActions | null>) {
  const [scale, setScale] = useState<number>(1);
  const [locationServicesDrawerOpen, setLocationServicesDrawerOpen] =
    useState<boolean>(false);
  const [currentLocation, setCurrentLocation] = useState<string | null>(null);
  const [currentServices, setCurrentServices] =
    useState<MapLocationServices | null>(null);
  const [hasInternationalAgents, setHasInternationalAgents] =
    useState<boolean>(false);
  const [activeActionsRef, setActiveActionsRef] =
    useState<PopoverRootActions | null>(null);
  const [hoveredMapPin, setHoveredMapPin] = useState<string | null>(null);

  const reset = () => {
    setCurrentLocation(null);
    setCurrentServices(null);
    setHoveredMapPin(null);
    activeActionsRef?.close();
  };

  const switchTab = () => {
    reset();
    setScale(1);
  };

  const handlePopoverOpenChange = ({
    eventDetails,
    label,
    services,
    actionsRef,
    hasInternationalAgents,
  }: MapPinHandlePopoverOpenChange) => {
    if (eventDetails.reason === "trigger-press") {
      setCurrentLocation(label);
      setCurrentServices(services);
      setActiveActionsRef(actionsRef.current);
      setHasInternationalAgents(hasInternationalAgents);
      /**
       * Close LocationServicesCard if popover is clicked once again
       */
      if (label === currentLocation) {
        reset();
      }
    }
    /**
     * Clear state on escape to allow popover to close
     */
    if (eventDetails.reason === "escape-key") {
      reset();
      return;
    }
    /**
     * Only cancel if the trigger event is "outside-press" or "focus-out"
     * and not clicking another PopoverTrigger
     */
    if (
      eventDetails.reason === "outside-press" ||
      eventDetails.reason === "focus-out"
    ) {
      const target = eventDetails.event?.target as Element;
      const isClickingAnotherTrigger = target?.closest(
        "[data-slot='popover-trigger']"
      );

      if (!isClickingAnotherTrigger && currentLocation) {
        eventDetails.cancel();
      }
    }
  };

  const handleDrawerOpenChange = (open: boolean) => {
    setLocationServicesDrawerOpen(open);

    if (!open) {
      setTimeout(() => reset(), 50);
    }
  };

  return {
    actionsRef,
    scale,
    setScale,
    currentLocation,
    setCurrentLocation,
    currentServices,
    setCurrentServices,
    hasInternationalAgents,
    setHasInternationalAgents,
    setActiveActionsRef,
    reset,
    switchTab,
    locationServicesDrawerOpen,
    setLocationServicesDrawerOpen,
    handleDrawerOpenChange,
    handlePopoverOpenChange,
    hoveredMapPin,
    setHoveredMapPin,
  };
}
