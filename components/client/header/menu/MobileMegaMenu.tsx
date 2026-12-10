"use client";

import Link from "next/link";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { useHeaderContext } from "@/contexts/header.context";
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";

export function MobileMegaMenu() {
  const { closeMobileMenu, closeMobileHeader, mobileHeader } =
    useHeaderContext();

  return (
    <>
      <div className="flex items-center gap-3 px-5 pt-6 pb-2">
        <button
          type="button"
          aria-label="Go back"
          onClick={closeMobileMenu}
          className="text-deep-blue focus-visible:ring-ayala-blue outline-none focus-visible:ring-2"
        >
          <ArrowLeftIcon className="size-8" />
        </button>
        <span className="universal-body-s text-deep-blue">Back</span>
      </div>

      <div className="flex flex-col p-3">
        {mobileHeader.menu?.url && (
          <Link
            href={mobileHeader.menu.url}
            onClick={closeMobileHeader}
            className="bg-ac-white group focus-visible:ring-ayala-blue flex items-center justify-between gap-4 p-4 pr-[28px] transition-colors duration-150 outline-none hover:bg-[#f5f7ff] focus-visible:ring-2 focus-visible:ring-inset"
          >
            <span className="desktop-heading-xxs text-deep-blue min-w-0 flex-1">
              {mobileHeader.menu?.title}
            </span>
            <span className="border-ayala-blue text-ayala-blue group-hover:bg-ayala-blue group-hover:text-ac-white flex size-8 flex-none items-center justify-center rounded-full border transition-colors duration-150">
              <ArrowRightIcon className="size-5" />
            </span>
          </Link>
        )}
        <GSAPFade
          flow="fade-to-top"
          stagger={0.1}
          className="flex flex-col p-3"
        >
          {mobileHeader.menu?.items?.map((item) => (
            <Link
              key={item?.slug}
              href={`${mobileHeader?.menu?.url}/${item?.slug}`}
              onClick={closeMobileHeader}
              className="bg-ac-white group focus-visible:ring-ayala-blue fade-to-top flex items-center justify-between gap-4 p-4 transition-colors duration-150 outline-none hover:bg-[#f5f7ff] focus-visible:ring-2 focus-visible:ring-inset"
            >
              <span className="desktop-label-m text-deep-blue min-w-0 flex-1 pl-4">
                {item?.title}
              </span>
              <span className="border-ayala-blue text-ayala-blue group-hover:bg-ayala-blue group-hover:text-ac-white flex size-8 flex-none items-center justify-center rounded-full border transition-colors duration-150">
                <ArrowRightIcon className="size-5" />
              </span>
            </Link>
          ))}
        </GSAPFade>
      </div>
    </>
  );
}
