"use client";

import Link from "next/link";
import { useEffect } from "react";
import { getMapLocationLabel } from "@/lib/map.util";
import { useLockScroll } from "@/hooks/useLockScroll";
import { useGlobal } from "@/contexts/global.context";
import { useMapPinContext } from "@/contexts/map-pin.context";
import { Drawer, DrawerContent, DrawerClose } from "@/components/ui/drawer";
import {
  MapPinIcon,
  XIcon,
  FlagCheckeredIcon,
  ArrowRightIcon,
} from "@phosphor-icons/react";

export function LocationServicesDrawer() {
  const { siteSettings } = useGlobal();
  const {
    currentLocation,
    currentServices,
    hasInternationalAgents,
    locationServicesDrawerOpen,
    setLocationServicesDrawerOpen,
    handleDrawerOpenChange,
  } = useMapPinContext();

  const serviceBaseUrl = siteSettings?.servicesRoute?.slug;

  useLockScroll(locationServicesDrawerOpen);

  useEffect(() => {
    setLocationServicesDrawerOpen(!!currentLocation);
  }, [currentLocation, setLocationServicesDrawerOpen]);

  return (
    <Drawer
      open={locationServicesDrawerOpen}
      onOpenChange={handleDrawerOpenChange}
      swipeDirection="down"
    >
      <DrawerContent className="!backdrop-blue-none h-[394px] !rounded-none">
        <div className="bg-ac-white border-light-gray flex h-full flex-col gap-4 border p-4 lg:w-[440px] lg:p-3">
          <div className="flex flex-row items-center gap-4">
            <div className="bg-ayala-blue text-ac-white flex min-h-12 min-w-12 items-center justify-center rounded-full">
              <MapPinIcon weight="thin" size={32} />
            </div>
            <h4 className="mobile-label-l text-deep-blue w-full text-[24px]">
              {currentLocation && getMapLocationLabel(currentLocation)}
            </h4>
            <DrawerClose
              render={
                <button
                  type="button"
                  aria-label="Close"
                  className="text-dark-blue m-0 flex min-h-8 min-w-8 cursor-pointer items-center justify-center"
                  onClick={() => handleDrawerOpenChange(false)}
                >
                  <XIcon aria-hidden="true" weight="thin" size={32} />
                </button>
              }
            />
          </div>
          {hasInternationalAgents && (
            <div className="flex flex-row items-center gap-4">
              <div className="bg-light-blue text-dark-blue flex min-h-10 min-w-10 items-center justify-center rounded-full">
                <FlagCheckeredIcon weight="thin" size={24} />
              </div>
              <p className="text-charcoal-gray universal-body-l w-full">
                With International Agents
              </p>
            </div>
          )}
          <p className="universal-overline text-charcoal-gray">
            Services Offered:
          </p>
          <div
            className="custom-scrollbar flex max-h-[264px] flex-col gap-4 overflow-y-auto"
            data-lenis-prevent
          >
            {currentServices?.map((service, index) => (
              <Link
                href={`/${serviceBaseUrl}/${service?.slug}`}
                className="universal-button-l text-ayala-blue flex flex-row items-center gap-3 hover:underline"
                key={index}
              >
                <div className="bg-ac-orange my-auto min-h-[7px] min-w-[7px] rounded-full" />
                {service?.title}
                <ArrowRightIcon size={24} />
              </Link>
            ))}
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
