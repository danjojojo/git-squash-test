"use client";

import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useGlobal } from "@/contexts/global.context";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { resolveMediaFormatUrl } from "@/lib/url.util";
import type { ServiceCardProps } from "@/types/sections/services.types";

export function ServiceCard({
  data,
  showOverline,
  openLinkInNewTab,
  className,
}: ServiceCardProps) {
  if (!data) return null;
  const { siteSettings } = useGlobal();
  const { featuredImage, featureOverline, questionOverline, title, slug } =
    data;
  const baseUrl = siteSettings?.servicesRoute?.slug;
  const href = `/${baseUrl}/${slug}`;

  return (
    <Link
      href={href}
      target={openLinkInNewTab ? "_blank" : undefined}
      rel={openLinkInNewTab ? "noopener noreferrer" : undefined}
      className={cn(
        className,
        "bg-ac-white group relative flex h-auto w-full flex-col lg:h-[438px] md:w-1/2 lg:w-1/4 lg:max-w-[325px]"
      )}
    >
      <Image
        src={resolveMediaFormatUrl(featuredImage, 'small')}
        alt={title}
        height={183}
        width={325}
        className="h-[120px] w-full object-cover lg:h-[183px] shrink-0"
      />
      <div className="flex h-full flex-row justify-between px-4 py-4 lg:flex-col lg:pt-6">
        <div className="flex max-w-[248px] flex-col lg:max-w-full lg:gap-4">
          {(featureOverline || questionOverline) && (
            <p className="universal-overline text-dark-gray line-clamp-3 text-[14px] xl:text-[16px]">
              {showOverline === "featureOverline"
                ? featureOverline
                : questionOverline}
            </p>
          )}
          <p className="lg:desktop-label-l mobile-label-l text-deep-blue">
            {title}
          </p>
        </div>
        <div className="border-ayala-blue text-ayala-blue group-hover:bg-ayala-blue group-hover:text-ac-white group-focus:bg-ayala-blue group-focus:text-ac-white ml-auto flex size-12 cursor-pointer items-center justify-center rounded-full border transition-colors">
          <ArrowRightIcon
            className="size-8 transition-colors"
            strokeWidth={1}
            weight="thin"
          />
        </div>
      </div>
    </Link>
  );
}
