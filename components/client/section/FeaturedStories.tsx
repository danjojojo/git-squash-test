"use client";

import Link from "next/link";
import Image from "next/image";
import { View } from "@/components/layout/View";
import { useGlobal } from "@/contexts/global.context";
import { resolveMediaFormatUrl } from "@/lib/url.util";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { MiddleLine } from "@/lib/lines/middle-line.util";
import type { FeaturedStoriesProps } from "@/types/sections/featured-stories.types";

export function FeaturedStories({ data }: FeaturedStoriesProps) {
  const { siteSettings } = useGlobal();
  const { stories, openLinkInNewTab } = data;

  if (!stories || stories.length <= 1) return null;

  return (
    <GSAPFade flow="fade-to-top" delay={0.5} stagger={0.2} className="relative">
      {/* For heading order */}
      <h2 className="sr-only">Featured Stories</h2>
      <MiddleLine className="h-full" />
      <View className="flex h-full flex-row flex-wrap justify-center md:mr-2 lg:mr-0 xl:mx-auto">
        {stories.map((story, index) => (
          <Link
            href={`/${siteSettings?.storiesRoute?.slug}/${story?.slug}`}
            className="fade-to-top group border-ac-white hover:bg-ac-white lg:border-y-none mr-2 flex h-auto w-full flex-col gap-4 border p-4 transition-colors duration-450 md:mr-0 md:max-w-1/2 lg:mr-0 lg:max-w-1/2 lg:flex-col lg:gap-[18px] lg:border-x lg:p-10 xl:flex-row"
            target={openLinkInNewTab ? "_blank" : undefined}
            rel={openLinkInNewTab ? "noopener noreferrer" : undefined}
            key={index}
          >
            {story?.featuredImage?.url && (
              <Image
                src={resolveMediaFormatUrl(story.featuredImage, "small")}
                alt={story?.title ?? `Featured Story ${index + 1}`}
                width={327}
                height={184}
                className="h-[116px] w-[207px] object-cover lg:max-h-[184px] lg:w-[327px]"
              />
            )}
            <div className="flex w-full flex-row justify-between lg:flex-col">
              <div className="flex w-full max-w-[271px] flex-col gap-4 lg:max-w-full">
                <p className="universal-overline text-ac-white group-hover:text-dark-gray">
                  {story?.category?.name}
                </p>
                <h3 className="text-ac-white lg:desktop-label-s mobile-label-s group-hover:text-deep-blue">
                  {story?.title}
                </h3>
              </div>
              <div className="border-ac-white text-ac-white group-hover:bg-ac-white group-hover:border-ayala-blue group-hover:text-ayala-blue mt-auto ml-auto flex size-12 items-center justify-center rounded-full border p-2">
                <ArrowRightIcon className="size-8" weight="thin" />
              </div>
            </div>
          </Link>
        ))}
      </View>
    </GSAPFade>
  );
}
