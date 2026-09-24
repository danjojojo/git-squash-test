"use client";

import Image from "next/image";
import { OfficerModal } from "./OfficerModal";
import { resolveMediaFormatUrl } from "@/lib/url.util";
import { ArrowRightIcon } from "@phosphor-icons/react";
import type { OfficerCardProps } from "@/types/sections/officers.types";

export function OfficerCard({ officer }: OfficerCardProps) {
  const { name, position, profilePicture } = officer;

  return (
    <div className="flex shrink-0 flex-col items-center gap-4 bg-white p-6 lg:min-h-[414px] md:min-h-[400px] h-full">
      <div className="relative size-44 shrink-0 overflow-hidden rounded-full">
        <Image
          src={resolveMediaFormatUrl(profilePicture, "small")}
          alt={profilePicture.alternativeText ?? name}
          fill
          className="object-cover"
          sizes="176px"
        />
      </div>
      <div className="flex h-full flex-col items-center justify-between gap-4">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="mobile-label-l lg:desktop-label-l text-deep-blue">
            {name}
          </p>
          <p className="universal-body-l text-charcoal-gray line-clamp-2">
            {position}
          </p>
        </div>
        <div>
          <OfficerModal
            officer={officer}
            trigger={
              <button
                aria-label={`View more about ${name}`}
                className="border-ayala-blue hover:bg-ayala-blue flex size-12 cursor-pointer items-center justify-center rounded-full border transition-colors [&:hover>svg]:text-white"
              >
                <ArrowRightIcon
                  aria-hidden="true"
                  className="text-ayala-blue size-8 transition-colors"
                  weight="thin"
                />
              </button>
            }
          />
        </div>
      </div>
    </div>
  );
}
