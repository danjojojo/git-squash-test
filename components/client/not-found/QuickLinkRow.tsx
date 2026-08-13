import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { QuickLinkRow } from "@/types/sections/quick-links.types";

export function QuickLinkRow({ item, className }: QuickLinkRow) {
  const slug = item.page?.slug;

  const inner = (
    <div className="group flex items-center justify-between gap-4 py-4">
      <span className="lg:desktop-label-s mobile-label-s text-ac-white max-lg:universal-button-l group-hover:text-light-blue transition-colors">
        {item.title}
      </span>
      <span className="border-ac-white group-hover:border-ac-white flex size-12 shrink-0 items-center justify-center rounded-full border transition-colors">
        <ArrowRight
          className="text-ac-white size-9"
          strokeWidth={1}
          aria-hidden
        />
      </span>
    </div>
  );

  if (!slug) return <div className="border-ac-white/20 border-t">{inner}</div>;

  return (
    <Link
      href={`/${slug}`}
      className={`border-ac-white focus-visible:ring-ac-white block outline-none not-first:border-t last:border-b focus-visible:rounded focus-visible:ring-2 ${className}`}
    >
      {inner}
    </Link>
  );
}
