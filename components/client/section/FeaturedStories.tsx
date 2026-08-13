"use client";

import Image from "next/image";
import Link from "next/link";
import { useGlobal } from "@/contexts/global.context";
import { resolveMediaUrl } from "@/lib/url.util";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { GSAPFade } from "@/components/shared/GSAPFade";
import type { FeaturedStoriesProps } from "@/types/sections/featured-stories.types";
import { View } from "@/components/layout/View";

export function FeaturedStories({ data }: FeaturedStoriesProps) {
  const { siteSettings } = useGlobal();
  const { stories, openLinkInNewTab } = data;

  return (
    <GSAPFade flow="fade-to-top" delay={0.5}>
      <View className="mx-auto flex h-full flex-row flex-wrap justify-center">
        {stories.map((story, index) => (
          <Link
            href={`/${siteSettings?.storiesRoute?.slug}/${story?.slug}`}
            className="fade-to-top group border-ac-white hover:bg-ac-white flex h-auto w-full flex-col gap-4 border p-4 transition-colors duration-450 lg:max-w-1/2 lg:flex-row lg:gap-[18px] lg:p-10"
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
