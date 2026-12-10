"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useModal } from "@/hooks/useModal";
import { XIcon } from "@phosphor-icons/react";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { resolveMediaFormatUrl, resolveMediaUrl } from "@/lib/url.util";
import { Dialog, DialogPortal, DialogOverlay } from "@/components/ui/dialog";
import type { VideoProps } from "@/types/sections/videos.types";

export function Video({ url, thumbnail, altText }: VideoProps) {
  const { isOpen, setIsOpen } = useModal();
  const videoUrl = resolveMediaUrl(url);
  const thumbnailUrl = thumbnail
    ? resolveMediaFormatUrl(thumbnail, "large")
    : null;

  return (
    <>
      {/* Thumbnail with play button */}
      <div className="w-full flex-none">
        <div className="relative aspect-video w-full">
          {thumbnailUrl ? (
            <Image
              src={thumbnailUrl}
              alt={altText ?? "Play video"}
              fill
              className="size-full object-cover"
              sizes="(min-width: 1024px) 898px, calc(100vw - 4rem)"
            />
          ) : (
            <video
              src={`${videoUrl}#t=0.1`}
              className="size-full object-cover"
              preload="metadata"
              muted
              playsInline
            />
          )}
          <div className="bg-deep-blue/20 pointer-events-none absolute inset-0" />
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Play video"
            className="bg-ac-white absolute top-1/2 left-1/2 flex size-[70px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full transition-transform hover:scale-110"
          >
            <Play
              size={24}
              className="fill-ayala-blue text-ayala-blue translate-x-0.5"
              aria-hidden
            />
          </button>
        </div>
      </div>

      {/* Video modal */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogPortal>
          <DialogOverlay className="!z-[99] bg-black/80" />
          <DialogPrimitive.Popup
            className="fixed top-1/2 left-1/2 !z-[99] w-[calc(100%-32px)] max-w-4xl -translate-x-1/2 -translate-y-1/2 transition-all outline-none data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0"
            data-lenis-prevent
          >
            <div className="relative">
              <DialogPrimitive.Close
                onClick={() => setIsOpen(false)}
                className="absolute -top-10 -right-2 flex cursor-pointer items-center justify-center text-white transition-colors"
                aria-label="Close video"
              >
                <XIcon
                  width={40}
                  height={40}
                  weight="thin"
                  className="!m-0 !p-0"
                />
                <span className="sr-only">Close video</span>
              </DialogPrimitive.Close>
              <div className="aspect-video w-full overflow-hidden bg-black">
                {isOpen && (
                  <video
                    key={videoUrl}
                    src={videoUrl}
                    className="size-full"
                    autoPlay
                    controls
                    playsInline
                  />
                )}
              </div>
            </div>
          </DialogPrimitive.Popup>
        </DialogPortal>
      </Dialog>
    </>
  );
}
