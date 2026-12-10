"use client";

import { XIcon } from "@phosphor-icons/react";
import { useLockScroll } from "@/hooks/useLockScroll";
import { getEmbedContent } from "@/lib/embeds/embeds.util";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import type { ReelModalProps } from "@/types/reels/reel-modal.types";
import { Dialog, DialogPortal, DialogOverlay } from "@/components/ui/dialog";

export function ReelModal({
  url,
  title,
  html,
  isLoading,
  onLoadEnd,
  onClose,
}: ReelModalProps) {
  useLockScroll(true);

  return (
    <Dialog open={true} onOpenChange={(open) => !open && onClose()}>
      <DialogPortal>
        <DialogOverlay className="!z-[99] bg-black/80" />
        <DialogPrimitive.Popup
          className="fixed top-1/2 left-1/2 !z-[99] max-h-[90dvh] w-[calc(100%-32px)] max-w-[400px] -translate-x-1/2 -translate-y-[54%] bg-black transition-all outline-none data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0"
          data-lenis-prevent
          aria-label={title}
          autoFocus
        >
          <div className="relative">
            <DialogPrimitive.Close
              autoFocus={false}
              onClick={onClose}
              className="absolute -top-10 -right-2 flex size-10 cursor-pointer items-center justify-center rounded-full border-none text-white transition-colors lg:-top-2 lg:-right-10"
              aria-label="Close video"
            >
              <XIcon size={40} weight="thin" />
              <span className="sr-only">Close video</span>
            </DialogPrimitive.Close>

            {isLoading && (
              <div className="absolute inset-0 z-10 flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                  <div className="h-12 w-12 animate-spin rounded-full border-4 border-white/20 border-t-white" />
                  <p className="text-sm text-white/60">Loading video...</p>
                </div>
              </div>
            )}
            {getEmbedContent(url, html, title, onLoadEnd)}
          </div>
        </DialogPrimitive.Popup>
      </DialogPortal>
    </Dialog>
  );
}
