"use client";

import { useLockScroll } from "@/hooks/useLockScroll";
import { useGlobal } from "@/contexts/global.context";
import { useMapPinContext } from "@/contexts/map-pin.context";
import { XIcon, FunnelSimpleIcon } from "@phosphor-icons/react";
import { Drawer, DrawerContent, DrawerClose } from "@/components/ui/drawer";
import { CheckboxFilter } from "../shared/CheckboxFilter";

export function DrawerFilter() {
  const { map } = useGlobal();

  if (!map?.mapDomesticServices || map?.mapDomesticServices?.length === 0)
    return null;

  const { mapDomesticServices } = map;

  const {
    selectedServices,
    domesticFilterDrawerOpen,
    setDomesticFilterDrawerOpen,
    toggleService,
    allServicesSelected,
    handleAllServicesChange,
    reset,
  } = useMapPinContext();

  useLockScroll(domesticFilterDrawerOpen);

  return (
    <>
      <button
        type="button"
        onClick={() => setDomesticFilterDrawerOpen(true)}
        aria-label="Open filters"
        className="border-ayala-blue hover:bg-ayala-blue hover:text-ac-white text-ayala-blue absolute top-0 left-0 z-20 ml-4 flex cursor-pointer items-center justify-center gap-2 rounded-full border p-2 transition-colors lg:ml-0 lg:hidden"
      >
        <FunnelSimpleIcon aria-hidden="true" weight="thin" size={32} />
      </button>

      <Drawer
        open={domesticFilterDrawerOpen}
        onOpenChange={setDomesticFilterDrawerOpen}
        swipeDirection="down"
      >
        <DrawerContent className="!backdrop-blue-none !rounded-none">
          <div className="bg-ac-white border-light-gray flex flex-col gap-4 border px-4 py-2 lg:p-4">
            <div className="border-light-gray flex h-12 flex-row items-center justify-between border-b">
              <h4 className="mobile-label-l text-deep-blue">Filter Services</h4>
              <DrawerClose
                render={
                  <button
                    type="button"
                    aria-label="Close filters"
                    className="text-dark-blue flex min-h-8 min-w-8 cursor-pointer items-center justify-center"
                    onClick={() => setDomesticFilterDrawerOpen(false)}
                  >
                    <XIcon aria-hidden="true" weight="thin" size={32} />
                  </button>
                }
              />
            </div>

            <div
              className="custom-scrollbar flex max-h-[320px] flex-col gap-3 overflow-y-auto"
              data-lenis-prevent
            >
              <CheckboxFilter
                key="all"
                label="All Services"
                checked={allServicesSelected || false}
                onChange={() => {
                  handleAllServicesChange();
                  reset();
                }}
              />
              {mapDomesticServices?.map((service, index) => (
                <CheckboxFilter
                  key={index}
                  label={service?.title || "Service"}
                  checked={selectedServices.includes(service?.slug || "")}
                  onChange={() => {
                    toggleService(service?.slug || "");
                    reset();
                  }}
                />
              ))}
            </div>
          </div>
        </DrawerContent>
      </Drawer>
    </>
  );
}
