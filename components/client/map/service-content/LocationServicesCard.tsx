"use client";

import Link from "next/link";
import { getMapLocationLabel } from "@/lib/map.util";
import { useGlobal } from "@/contexts/global.context";
import { useMapPinContext } from "@/contexts/map-pin.context";
import {
  MapPinIcon,
  XIcon,
  ArrowRightIcon,
  FlagCheckeredIcon,
} from "@phosphor-icons/react";

export function LocationServicesCard() {
  const { siteSettings } = useGlobal();
  const { currentLocation, currentServices, reset, hasInternationalAgents } =
    useMapPinContext();

  if (!currentLocation) return null;
  const serviceBaseUrl = siteSettings?.servicesRoute?.slug;

  return (
    <div className="flex max-h-[600px] flex-col items-center justify-center gap-4 lg:gap-6">
      <div className="bg-ac-white border-extra-light-gray flex flex-col gap-4 border p-3 lg:w-[440px]">
        <div className="flex flex-row items-center gap-4">
          <div className="bg-ayala-blue text-ac-white flex min-h-12 min-w-12 items-center justify-center rounded-full">
            <MapPinIcon weight="thin" size={32} />
          </div>
          <h4 className="lg:desktop-label-l mobile-label-l text-deep-blue w-full">
            {getMapLocationLabel(currentLocation)}
          </h4>
          <button
            type="button"
            aria-label="Clear selected location"
            className="text-ayala-blue m-0 flex min-h-8 min-w-8 cursor-pointer items-center justify-center"
            onClick={reset}
          >
            <XIcon aria-hidden="true" weight="thin" size={32} />
          </button>
        </div>
        {hasInternationalAgents && (
          <div className="flex flex-row items-center gap-4">
            <div className="bg-light-blue text-dark-blue flex min-h-10 min-w-10 items-center justify-center rounded-full">
              <FlagCheckeredIcon weight="thin" size={24} />
            </div>
            <p className="text-charcoal-gray universal-body-l w-full">With International Agents</p>
          </div>
        )}
        <p className="universal-overline text-charcoal-gray">
          Services Offered:
        </p>
        <div
          className="custom-scrollbar flex max-h-[285px] flex-col gap-4 overflow-y-auto"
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
    </div>
  );
}
