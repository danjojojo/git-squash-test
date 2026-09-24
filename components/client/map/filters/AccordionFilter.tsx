"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useGlobal } from "@/contexts/global.context";
import { CaretUpIcon, CaretDownIcon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { CheckboxFilter } from "../shared/CheckboxFilter";
import { useMapPinContext } from "@/contexts/map-pin.context";
import { GSAPFade } from "@/components/shared/GSAPFade";

export function AccordionFilter() {
  const { map } = useGlobal();
  if (!map?.mapDomesticServices || map?.mapDomesticServices?.length === 0)
    return null;
  const { mapDomesticServices } = map;

  const {
    openItems,
    setOpenItems,
    isOpen,
    selectedServices,
    toggleService,
    allServicesSelected,
    handleAllServicesChange,
    reset,
  } = useMapPinContext();

  return (
    <GSAPFade flow="fade-to-top" stagger={0.1}>
      <div className="fade-to-top bg-ac-white border-extra-light-gray absolute z-20 block">
        <Accordion
          value={openItems}
          onValueChange={setOpenItems}
          className="w-[248px] border"
          data-lenis-prevent
        >
          <AccordionItem className="px-4 py-2" value="filter">
            <div
              className={cn(
                isOpen && "border-light-gray border-b",
                "flex h-12 flex-row items-center justify-between py-2"
              )}
            >
              <span className="lg:!desktop-label-xs mobile-label-xs text-deep-blue">
                Filter Services
              </span>
              <AccordionTrigger
                aria-label={isOpen ? "Show filter" : "Hide filter"}
                className="border-ayala-blue w-fit cursor-pointer rounded-full border p-1"
              >
                {isOpen ? (
                  <CaretUpIcon
                    weight="thin"
                    size={24}
                    className="text-ayala-blue"
                  />
                ) : (
                  <CaretDownIcon
                    weight="thin"
                    size={24}
                    className="text-ayala-blue"
                  />
                )}
              </AccordionTrigger>
            </div>
            <AccordionContent
              className={cn(
                isOpen ? "mt-2" : "mt-0",
                "custom-scrollbar flex max-h-[302px] flex-col gap-3 overflow-y-auto"
              )}
            >
              <CheckboxFilter
                key="all"
                label="All Services"
                checked={allServicesSelected || false}
                onChange={() => {
                  handleAllServicesChange();
                  reset();
                }}
                className="fade-to-top"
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
                  className="fade-to-top"
                />
              ))}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </GSAPFade>
  );
}
