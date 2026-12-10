"use client";

import { StoryCard } from "./StoryCard";
import { CTA } from "@/components/shared/CTA";
import { getCtaHref } from "@/lib/route.util";
import { View } from "@/components/layout/View";
import { useGlobal } from "@/contexts/global.context";
import { Overline } from "@/components/shared/Overline";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { VerticalLine } from "@/lib/lines/vertical-line-util";
import type { MoreStoriesClientProps } from "@/types/stories/more-stories.types";

export function MoreStoriesClient({
  text,
  cta,
  stories,
  openLinkInNewTab,
}: MoreStoriesClientProps) {
  const { siteSettings } = useGlobal();
  return (
    <View className="relative mx-auto flex w-full flex-col items-center justify-center gap-16 px-4 py-10 lg:px-10 lg:py-20">
      <VerticalLine className="border-deep-blue" />
      <GSAPFade flow="fade-to-top">
        <div className="fade-to-top relative z-3 flex flex-col items-center justify-center gap-6 lg:max-w-[690px] xl:max-w-[900px]">
          <Overline text={text?.overline ?? "Stories"} variant="dark" />
          <h1 className="text-deep-blue lg:desktop-heading-m mobile-heading-m">
            {text?.title ?? "Insights & Updates"}
          </h1>
          <CTA
            as="link"
            type="Page"
            href={
              cta ? getCtaHref(cta) : `/${siteSettings?.storiesRoute?.slug}`
            }
            label={cta?.label ?? "View All Stories"}
            newTab={cta?.link.newTab}
            variant="primary"
            className="w-fit"
          />
        </div>
      </GSAPFade>

      <GSAPFade flow="fade-to-top" className="w-full" stagger={0.1} delay={0.5}>
        <div className="relative z-3 flex w-full flex-col gap-5 lg:flex-row">
          {stories &&
            stories.map((story, index) => {
              if (!story) return null;
              return (
                <div className="fade-to-top w-full lg:w-[33.33%]" key={index}>
                  <StoryCard
                    key={story?.slug}
                    story={story}
                    href={`/${siteSettings?.storiesRoute?.slug}/${story.slug}`}
                    openLinkInNewTab={openLinkInNewTab}
                  />
                </div>
              );
            })}
        </div>
      </GSAPFade>
    </View>
  );
}
