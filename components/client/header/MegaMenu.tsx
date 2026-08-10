import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { MegaMenuProps } from "../../../types/layout/header.types";

export function MegaMenu({
  openMenu,
  megaMenuPage,
  megaMenuItems,
  onClose,
}: MegaMenuProps) {
  const parentSlug = megaMenuPage?.slug ?? "";

  return (
    <div
      className="border-light-gray bg-ac-white hidden h-full flex-col items-start gap-5 border-t px-10 py-10 lg:flex"
      data-lenis-prevent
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
            <ArrowRight className="size-5" strokeWidth={1} />
          </span>
        </Link>
      )}

      <div className="custom-scrollbar grid max-h-[332px] w-full grid-cols-3 content-start overflow-y-auto">
        {megaMenuItems.map((item) => (
          <Link
            key={item.slug}
            href={`/${parentSlug}/${item.slug}`}
            onClick={onClose}
            className="bg-ac-white group focus-visible:ring-ayala-blue flex w-full justify-between gap-4 p-4 transition-colors duration-150 outline-none hover:bg-[#f5f7ff] focus-visible:ring-2 focus-visible:ring-inset"
          >
            <span className="desktop-label-m text-deep-blue min-w-0">
              {item.title}
            </span>
            <span className="border-ayala-blue text-ayala-blue group-hover:bg-ayala-blue group-hover:text-ac-white flex size-8 flex-none items-center justify-center rounded-full border transition-colors duration-150">
              <ArrowRight className="size-5" strokeWidth={1} />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
