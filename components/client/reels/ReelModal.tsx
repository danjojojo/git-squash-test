"use client";

import { X } from "lucide-react";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { Dialog, DialogPortal, DialogOverlay } from "@/components/ui/dialog";
import { useLockScroll } from "@/hooks/useLockScroll";
import { getEmbedContent } from "@/lib/embeds/embeds.util";
import type { ReelModalProps } from "@/types/reels/reel-modal.types";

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
          className="fixed top-1/2 left-1/2 !z-[99] max-h-[90dvh] w-[calc(100%-32px)] max-w-[400px] -translate-x-1/2 -translate-y-1/2 transition-all outline-none data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0"
          data-lenis-prevent
          aria-label={title}
        >
          <div className="relative">
            <DialogPrimitive.Close
              onClick={onClose}
              className="absolute -top-10 right-0 flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white transition-colors hover:bg-white/40"
              aria-label="Close video"
            >
              <X size={18} />
              <span className="sr-only">Close video</span>
            </DialogPrimitive.Close>
            {isLoading && (
              <div className="absolute inset-0 z-10 flex items-center justify-center rounded-lg bg-black/40">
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
