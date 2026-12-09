"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { sanitizeCkeditorHtml } from "@/lib/sanitize.util";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { useModal } from "@/hooks/useModal";
import {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogTitle,
} from "@/components/ui/dialog";
import { resolveMediaFormatUrl } from "@/lib/url.util";
import type { OfficerFragmentFragment } from "@/lib/graphql/generated/graphql";
import "@/styles/ckeditor.css";

interface OfficerModalProps {
  officer: OfficerFragmentFragment;
  trigger: React.ReactNode;
}

export function OfficerModal({ officer, trigger }: OfficerModalProps) {
  const { isOpen, setIsOpen } = useModal();
  if (!officer) return null;
  const { name, position, dateAppointed, details, profilePicture } = officer;
  const sanitizedContent = details
    ? sanitizeCkeditorHtml(details).trim()
    : null;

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
            <div className="flex flex-col items-center gap-4 p-6 lg:w-[280px] lg:shrink-0 lg:justify-start lg:pt-10">
              <div className="relative size-48 shrink-0 overflow-hidden rounded-full lg:size-52">
                <Image
                  src={resolveMediaFormatUrl(profilePicture, "small")}
                  alt={profilePicture.alternativeText ?? name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 192px, 208px"
                />
              </div>

              {dateAppointed && (
                <div className="flex flex-col items-center gap-1 text-center">
                  <span className="universal-body-s text-ayala-blue">
                    Date Appointed
                  </span>
                  <span className="universal-body-m text-charcoal-gray">
                    {dateAppointed}
                  </span>
                </div>
              )}
            </div>

            {/* Right panel – name, position, content */}
            <div className="custom-scrollbar flex flex-col gap-4 overflow-y-auto px-6 pt-4 pb-8 lg:flex-1 lg:pt-10">
              <div className="flex flex-col gap-1">
                <DialogTitle className="mobile-label-m lg:desktop-label-m text-deep-blue">
                  {name}
                </DialogTitle>
                <p className="lg:desktop-label-xs text-ac-orange">{position}</p>
              </div>

              <div
                className="ckeditor-content modal-content universal-body-m text-charcoal-gray whitespace-pre-line"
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
