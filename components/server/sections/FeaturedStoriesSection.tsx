import { resolveMediaUrl } from "@/lib/url.util";
import { getSiteSettings } from "@/services/layout.service";
import type { FeaturedStoriesProps } from "@/types/sections/featured-stories.types";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export async function FeaturedStoriesSection({ data }: FeaturedStoriesProps) {
  if (!data || !data.stories || data.stories.length === 0) return null;
  const { stories, openLinkInNewTab } = data;
  const siteSettings = await getSiteSettings();
  return (
    <section className="bg-ayala-blue w-full">
      <div className="mx-auto flex h-full max-w-[1440px] flex-row flex-wrap justify-center">
        {stories.map((story, index) => (
          <Link
            href={`/${siteSettings?.storiesRoute?.slug}/${story?.slug}`}
            className="group border-ac-white flex h-auto w-full flex-col gap-4 border p-4 lg:max-w-1/2 lg:flex-row lg:gap-[18px] lg:p-10"
            target={openLinkInNewTab ? "_blank" : undefined}
            key={index}
          >
            {story?.featuredImage?.url && (
              <Image
                src={resolveMediaUrl(story.featuredImage.url)}
                alt={story?.title}
                width={327}
                height={184}
                className="h-full w-[207px] object-cover lg:w-[327px]"
              />
            )}
            <div className="flex w-full flex-row justify-between lg:flex-col">
              <div className="flex w-full max-w-[271px] flex-col gap-4 lg:max-w-full">
                <p className="universal-overline text-ac-white">
                  {story?.category?.name}
                </p>
                <h3 className="text-ac-white lg:desktop-label-s mobile-label-s">
                  {story?.title}
                </h3>
              </div>
              <div className="border-ac-white text-ac-white group-hover:bg-ac-white group-hover:text-ayala-blue mt-auto ml-auto flex size-12 items-center justify-center rounded-full border p-2">
                <ArrowRight className="size-8" strokeWidth={1} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
