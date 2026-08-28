"use client";

import Link from "next/link";
import { View } from "@/components/layout/View";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { GSAPFade } from "@/components/shared/GSAPFade";
import type { MegaMenuProps } from "../../../types/layout/header.types";

export function MegaMenu({
  openMenu,
  megaMenuPage,
  megaMenuItems,
  onClose,
}: MegaMenuProps) {
  const parentSlug = megaMenuPage?.slug ?? "";

  return (
    <div className="border-light-gray bg-ac-white border-t">
      <GSAPFade
        flow="fade-to-bottom"
        stagger={0.1}
        className="mx-auto hidden h-full w-full max-w-[1440px] flex-col items-start gap-5 px-10 py-10 transition-colors lg:flex"
      >
        {megaMenuPage && (
          <Link
            href={`/${megaMenuPage.slug}`}
            onClick={onClose}
            className="bg-ac-white group focus-visible:ring-ayala-blue flex w-fit items-center justify-between gap-4 transition-colors duration-150 outline-none hover:bg-[#f5f7ff] focus-visible:ring-2 focus-visible:ring-inset"
          >
            <span className="desktop-heading-xxs text-deep-blue min-w-0">
              {megaMenuPage?.title ?? openMenu}
            </span>
            <span className="border-ayala-blue text-ayala-blue group-hover:bg-ayala-blue group-hover:text-ac-white flex size-8 flex-none items-center justify-center rounded-full border transition-colors duration-150">
              <ArrowRightIcon className="size-5" weight="thin" />
            </span>
          </Link>
        )}

        <div
          className="custom-scrollbar grid max-h-[332px] w-full grid-cols-3 content-start overflow-y-auto scroll-smooth"
          data-lenis-prevent
        >
          {megaMenuItems.map((item) => (
            <Link
              key={item.slug}
              href={`/${parentSlug}/${item.slug}`}
              onClick={onClose}
              className="bg-ac-white group focus-visible:ring-ayala-blue fade-to-bottom flex w-full justify-between gap-4 p-4 transition-colors duration-150 outline-none hover:bg-[#f5f7ff] focus-visible:ring-2 focus-visible:ring-inset"
            >
              <span className="desktop-label-m text-deep-blue line-clamp-2 min-w-0">
                {item.title}
              </span>
              <span className="border-ayala-blue text-ayala-blue group-hover:bg-ayala-blue group-hover:text-ac-white flex size-8 flex-none items-center justify-center rounded-full border transition-colors duration-150">
                <ArrowRightIcon className="size-5" weight="thin" />
              </span>
            </Link>
          ))}
        </div>
      </GSAPFade>
    </div>
  );
}
