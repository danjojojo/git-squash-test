"use client";

import { useGlobal } from "@/contexts/global.context";

export function FeaturedServicesCard() {
  const { map } = useGlobal();
  if (!map || !map?.mapInfo?.domesticLocations) return null;

  const { featuredServices } = map.mapInfo;
  if (!featuredServices || featuredServices.length === 0) return null;

  return (
    <div className="flex max-h-[600px] flex-col items-center justify-center gap-4 lg:gap-6">
      {featuredServices.map((service, index) => (
        <div
          className="bg-ac-white border-extra-light-gray flex flex-col gap-4 border p-3 max-w-[440px] lg:w-[440px]"
          key={index}
        >
          <h4 className="lg:desktop-label-l mobile-label-l text-deep-blue">
            {service?.title}
          </h4>
          <p className="universal-body-m text-charcoal-gray">
            {service?.subtitle}
          </p>
        </div>
      ))}
    </div>
  );
}
