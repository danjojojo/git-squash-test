import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { resolveMediaFormatUrl, resolveMediaUrl } from "@/lib/url.util";
import { ArrowRightIcon } from "@phosphor-icons/react";
import type { StoryCardProps } from "@/types/stories/stories-listing.types";

export function StoryCard({
  story,
  href,
  openLinkInNewTab,
  className,
}: StoryCardProps) {
  return (
    <Link
      href={href}
      target={openLinkInNewTab ? "_blank" : undefined}
      rel={openLinkInNewTab ? "noopener noreferrer" : undefined}
      className={cn(
        className,
        "group border-card-stroke bg-ac-white hover:bg-ayala-blue focus:bg-ayala-blue flex flex-col border transition-colors duration-300"
      )}
    >
      {story.featuredImage?.url && (
        <div className="relative aspect-[555/312] w-full shrink-0 overflow-hidden">
          <Image
            src={resolveMediaFormatUrl(story.featuredImage, 'small')}
            alt={story.featuredImage.alternativeText ?? story.title}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 33vw"
          />
        </div>
      )}
      <div className="flex flex-1 items-start justify-between gap-4 px-4 pt-4 pb-4">
        <div className="flex min-w-0 flex-col gap-4">
          {story.category?.name && (
            <p className="universal-overline text-dark-gray group-hover:text-ac-white group-focus:text-ac-white uppercase">
              {story.category.name}
            </p>
          )}
          <p className="mobile-label-s lg:desktop-label-s text-deep-blue group-hover:text-ac-white group-focus:text-ac-white line-clamp-3 lg:h-[87px]">
            {story.title}
          </p>
        </div>
        <div className="border-ayala-blue text-ayala-blue group-hover:bg-ayala-blue group-hover:text-ac-white group-hover:border-ac-white group-focus:text-ac-white group-focus:border-ac-white mt-1 flex shrink-0 items-center justify-center rounded-full border p-2">
          <ArrowRightIcon className="size-8" weight="thin" />
        </div>
      </div>
    </Link>
  );
}
