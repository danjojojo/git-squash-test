"use client";

import { X } from "lucide-react";
import { useEscapeKey } from "@/hooks/useEscapeKey";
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
  useEscapeKey(onClose);

  return (
    <div
      className="fixed inset-0 z-99 flex items-center justify-center bg-black/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex max-h-[90dvh] w-full max-w-[400px] flex-col">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close video"
          className="absolute -top-10 right-0 flex size-8 items-center justify-center rounded-full bg-white/20 text-white transition-colors hover:bg-white/40"
        >
          <X size={18} />
        </button>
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
    </div>
  );
}
