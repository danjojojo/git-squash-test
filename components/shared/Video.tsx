"use client";

import { useState } from "react";
import { Play, X } from "lucide-react";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import {
  Dialog,
  DialogPortal,
  DialogOverlay,
} from "@/components/ui/dialog";
import { resolveMediaUrl } from "@/lib/url.util";
import { useLockScroll } from "@/hooks/useLockScroll";

export function Video({ url }: { url: string }) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const videoUrl = resolveMediaUrl(url);
  useLockScroll(isOpen);

  return (
    <>
      {/* Thumbnail with play button */}
      <div className="w-full flex-none">
        <div className="relative aspect-video w-full">
          <video
            src={videoUrl}
            className="size-full object-cover"
            preload="metadata"
            muted
            playsInline
          />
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
            className="fixed top-1/2 left-1/2 !z-[99] w-[calc(100%-32px)] max-w-4xl -translate-x-1/2 -translate-y-1/2 outline-none transition-all data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0"
            data-lenis-prevent
          >
            <div className="relative">
              <DialogPrimitive.Close
                onClick={() => setIsOpen(false)}
                className="absolute -top-10 right-0 flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white transition-colors hover:bg-white/40"
                aria-label="Close video"
              >
                <X size={18} />
                <span className="sr-only">Close video</span>
              </DialogPrimitive.Close>
              <div className="aspect-video w-full overflow-hidden rounded-lg bg-black">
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
