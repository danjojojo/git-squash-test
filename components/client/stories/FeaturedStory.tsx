"use client";

import Image from "next/image";
import { CTA } from "@/components/shared/CTA";
import { View } from "@/components/layout/View";
import { resolveMediaFormatUrl } from "@/lib/url.util";
import { Overline } from "@/components/shared/Overline";
import { GSAPFade } from "@/components/shared/GSAPFade";
import type { FeaturedStoryProps } from "@/types/stories/featured-story.types";

export function FeaturedStory({ data }: FeaturedStoryProps) {
  const { story } = data;
  if (!story) return null;

  return (
    <section className="bg-ac-white relative w-full">
      <View className="relative mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-center lg:px-0">
        {/* Image */}
        {story?.featuredImage?.url && (
          <GSAPFade
            flow="fade-to-top"
            className="relative h-[258px] w-full shrink-0 lg:h-[376px] xl:w-[669px] lg:w-1/2"
          >
            <Image
              src={resolveMediaFormatUrl(story?.featuredImage, "medium")}
              alt={story?.title ?? "Featured Story"}
              fill
              className="fade-to-top object-cover"
              sizes="(max-width: 1024px) 100vw, 46vw"
            />
          </GSAPFade>
        )}

        {/* Text block */}
        <GSAPFade
          flow="fade-to-top"
          stagger={0.2}
          className="flex flex-col gap-6 px-0 pt-10 lg:max-w-[691px] lg:px-10 lg:py-10"
        >
          {story && (
            <>
              <Overline
                text="Featured Story"
                variant="dark"
                className="fade-to-top"
              />

              {story?.title && (
                <h2 className="mobile-heading-xxs lg:desktop-heading-xxs text-deep-blue fade-to-top max-w-full">
                  {story.title}
                </h2>
              )}
              {story?.excerpt && (
                <p className="mobile-label-s lg:desktop-label-s text-charcoal-gray fade-to-top line-clamp-3 lg:line-clamp-2 lg:max-w-full">
                  {story.excerpt}
                </p>
              )}
            </>
          )}

          <div>
            <CTA
              as="link"
              href={`/${story?.slug}`}
              label="Read More"
              variant="primary"
              type="Story"
              newTab={data.newTab}
              className="fade-to-top"
            />
          </div>
        </GSAPFade>
      </View>
    </section>
  );
}
