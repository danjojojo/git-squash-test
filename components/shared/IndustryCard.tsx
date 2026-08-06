"use client";

import Image from "next/image";
import Link from "next/link";
import { resolveMediaUrl } from "@/lib/url.util";
import { ArrowRight } from "lucide-react";
import { useSiteSettings } from "@/contexts/site-settings.context";
import type { Industry } from "@/types/shared/industry-card.types";

export function IndustryCard({ data }: Industry) {
  const siteSettings = useSiteSettings();

  return (
    <Link
      href={`/${siteSettings?.industriesRoute?.slug}/${data?.slug}`}
      className="group bg-ac-white relative flex h-full w-full max-w-[440px] flex-col justify-between gap-4 p-4 lg:h-[354px] lg:w-[33.333%] lg:gap-6 lg:p-6"
    >
      <div className="flex flex-row items-center gap-6 lg:flex-col lg:items-start">
        {data?.featuredImage?.url && (
          <Image
            src={resolveMediaUrl(data.featuredImage.url)}
            alt={data.title}
            width={88}
            height={88}
            className="size-[64px] rounded-full object-cover lg:size-[88px]"
          />
        )}
        <div className="flex flex-col gap-6">
          <h2 className="lg:desktop-heading-xxs mobile-heading-xxs text-deep-blue line-clamp-2">
            {data?.title}
          </h2>
          <p className="universal-body-m text-charcoal-gray hidden lg:block line-clamp-2">
            {data?.excerpt}
          </p>
        </div>
      </div>
      <div className="ml-auto lg:absolute bottom-6 right-6">
        <div className="border-ayala-blue text-ayala-blue group-hover:bg-ayala-blue group-hover:text-ac-white flex size-12 items-center justify-center rounded-full border p-2">
          <ArrowRight className="size-8" strokeWidth={1} />
        </div>
      </div>
    </Link>
  );
}
