"use client";

import Image from "next/image";
import { X } from "lucide-react";
import sanitizeHtml from "sanitize-html";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { useModal } from "@/hooks/useModal";
import {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogTitle,
} from "@/components/ui/dialog";
import { resolveMediaUrl } from "@/lib/url.util";
import { useLockScroll } from "@/hooks/useLockScroll";
import type { BrandsFragmentFragment } from "@/lib/graphql/generated/graphql";

interface BrandsModalProps {
  brand: BrandsFragmentFragment["brands"][number];
  trigger: React.ReactNode;
}

export function BrandsModal({ brand, trigger }: BrandsModalProps) {
  const { isOpen, setIsOpen } = useModal();
  useLockScroll(isOpen);

  if (!brand) return null;
  const { title, logo, content, dateIntegrated, coreServices } = brand;
  const sanitizedContent = content ? sanitizeHtml(content) : null;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <div onClick={() => setIsOpen(true)} className="contents">
        {trigger}
      </div>

      <DialogPortal>
        <DialogOverlay className="!z-[99] bg-black/60" />
        <DialogPrimitive.Popup
          className="fixed top-1/2 left-1/2 !z-[99] w-[calc(100%-32px)] max-w-[1130px] -translate-x-1/2 -translate-y-1/2 bg-white shadow-xl transition-all outline-none data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 lg:w-full"
          data-lenis-prevent
        >
          {/* Close button */}
          <DialogPrimitive.Close
            onClick={() => setIsOpen(false)}
            className="text-deep-blue absolute top-4 right-4 z-10 flex size-8 cursor-pointer items-center justify-center transition-opacity hover:opacity-70"
            aria-label="Close"
          >
            <X className="size-5" />
            <span className="sr-only">Close</span>
          </DialogPrimitive.Close>

          <div className="flex h-[85vh] flex-col overflow-hidden lg:h-[80vh] lg:flex-row">
            {/* Left panel – photo + date */}
            <div className="flex flex-col items-start gap-4 p-6 lg:w-[296px] lg:shrink-0 lg:items-center lg:justify-start lg:pt-10">
              <div className="relative size-48 shrink-0 overflow-hidden rounded-full lg:size-[296px]">
                <Image
                  src={resolveMediaUrl(logo.url)}
                  alt={logo.alternativeText ?? title}
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 192px, 208px"
                />
              </div>

              <div className="flex flex-col gap-1 lg:items-center lg:text-center">
                <span className="universal-body-s text-ayala-blue">
                  Date integrated with AC Logistics
                </span>
                <span className="universal-body-m text-charcoal-gray text-[14px]">
                  {dateIntegrated ?? "N/A"}
                </span>
              </div>
              <div className="flex flex-col gap-1 lg:items-center lg:text-center">
                <span className="universal-body-s text-ayala-blue">
                  Core services
                </span>
                <span className="universal-body-m text-charcoal-gray text-[14px]">
                  {coreServices ?? "N/A"}
                </span>
              </div>
            </div>

            {/* Right panel – name, position, content */}
            <div className="custom-scrollbar flex flex-col gap-4 overflow-y-auto px-6 pt-4 pb-8 lg:flex-1 lg:pt-10">
              <div
                className="brands-content universal-body-m text-charcoal-gray whitespace-pre-line"
                dangerouslySetInnerHTML={{
                  __html: sanitizedContent ?? "No available content.",
                }}
              />
            </div>
          </div>
        </DialogPrimitive.Popup>
      </DialogPortal>
    </Dialog>
  );
}
