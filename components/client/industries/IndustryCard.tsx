"use client";

import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useGlobal } from "@/contexts/global.context";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { resolveMediaFormatUrl } from "@/lib/url.util";
import type { Industry } from "@/types/shared/industry-card.types";

export function IndustryCard({
  data,
  className,
  variant = "expertise",
}: Industry) {
  const { siteSettings } = useGlobal();
  const isExpertise = variant === "expertise";

  return (
    <Link
      href={`/${siteSettings?.industriesRoute?.slug}/${data?.slug}`}
      className={cn(
        className,
        isExpertise
          ? "group bg-ac-white relative flex h-full w-full flex-col justify-between gap-4 p-4 lg:h-[354px] lg:w-1/3 lg:max-w-[440px] lg:gap-6 lg:p-6"
          : "group bg-ac-white flex h-full w-full flex-col gap-2 border p-4 lg:h-[254px] lg:w-1/4 lg:max-w-[324.75px] lg:p-6"
      )}
    >
      <div className="flex flex-row items-center gap-6 lg:flex-col lg:items-start">
        {data?.featuredImage?.url && (
          <Image
            src={resolveMediaFormatUrl(data.featuredImage, 'thumbnail')}
            alt={data?.title ?? "Industry"}
            width={88}
            height={88}
            className="size-[64px] rounded-full object-cover lg:size-[88px] shrink-0"
          />
        )}
        <div className={cn("flex flex-col gap-6", !isExpertise && "!w-[calc(100%-60px)] xl:w-full")}>
          <h2
            className={cn(
              isExpertise
                ? "lg:desktop-heading-xxs mobile-heading-xxs text-deep-blue line-clamp-2"
                : "lg:desktop-label-l mobile-heading-xxs text-deep-blue line-clamp-2 text-[24px] lg:line-clamp-3 lg:text-[28px] wrap-break-word"
            )}
          >
            {data?.title}
          </h2>
          <p className="universal-body-m text-charcoal-gray line-clamp-2 hidden lg:block w-[calc(100%-60px)]">
            {data?.excerpt}
          </p>
        </div>
      </div>
      <div className="right-6 bottom-6 ml-auto lg:absolute">
        <div className="border-ayala-blue text-ayala-blue group-hover:bg-ayala-blue group-hover:text-ac-white group-focus:bg-ayala-blue group-focus:text-ac-white flex size-12 items-center justify-center rounded-full border p-2">
          <ArrowRightIcon className="size-8" weight="thin" />
        </div>
      </div>
    </Link>
  );
}
