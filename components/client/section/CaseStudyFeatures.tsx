"use client";

import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { CTA } from "@/components/shared/CTA";
import { View } from "@/components/layout/View";
import { resolveMediaFormatUrl, resolveMediaUrl } from "@/lib/url.util";
import { useGlobal } from "@/contexts/global.context";
import { Overline } from "@/components/shared/Overline";
import { GSAPFade } from "@/components/shared/GSAPFade";
import type { CaseStudyFeaturesProps } from "@/types/sections/case-study-features.types";

export function CaseStudyFeatures({ data, variant }: CaseStudyFeaturesProps) {
  const { text, stories, openLinkInNewTab } = data;
  const { siteSettings } = useGlobal();

  const bigCard = stories[0];
  const smallCards = stories.slice(1);

  const textCentered = variant && variant === "centered";
  return (
    <View
      className={cn(
        textCentered ? "lg:items-center" : "lg:items-start",
        "mx-auto flex flex-col gap-[42px] px-4 py-10 lg:px-10 lg:py-20"
      )}
    >
      <GSAPFade
        flow="fade-to-top"
        className={cn(
          textCentered ? "lg:items-center" : "lg:items-start",
          "flex max-w-[785px] flex-col justify-center gap-6"
        )}
      >
        <Overline
          text={text?.overline}
          variant="dark"
          className="fade-to-top"
        />
        <h2 className="lg:desktop-heading-m mobile-heading-m text-deep-blue fade-to-top">
          {text?.title}
        </h2>
      </GSAPFade>
      <div className="flex flex-col gap-5 lg:flex-row">
        {bigCard && (
          <GSAPFade
            flow="fade-to-top"
            delay={0.3}
            className="w-full lg:max-w-[670px]"
          >
            <div className="fade-to-top border-light-gray relative flex h-full flex-col border">
              {bigCard?.featuredImage?.url && (
                <Image
                  src={resolveMediaFormatUrl(bigCard?.featuredImage, "medium")}
                  alt={bigCard?.title ?? "Big Card Image"}
                  height={376}
                  width={670}
                  className="object-cover"
                />
              )}
              <div className="flex flex-1 flex-col justify-between gap-5 p-4 lg:px-6 lg:pt-5 lg:pb-6">
                <div className="flex flex-col gap-2 lg:gap-4">
                  <Overline text={bigCard?.category?.name} variant="dark" />
                  <h2 className="lg:desktop-heading-xxs mobile-heading-xxs text-deep-blue line-clamp-4">
                    {bigCard?.title}
                  </h2>
                  <p className="text-charcoal-gray lg:desktop-label-s mobile-label-s line-clamp-2">
                    {bigCard?.excerpt}
                  </p>
                </div>
                <CTA
                  as="link"
                  href={`/${siteSettings?.storiesRoute?.slug}/${bigCard?.slug}`}
                  label="Read More"
                  variant="primary"
                  className="h-fit w-fit"
                  newTab={openLinkInNewTab}
                />
              </div>
            </div>
          </GSAPFade>
        )}
        {smallCards && smallCards.length > 0 && (
          <GSAPFade
            flow="fade-to-top"
            stagger={0.2}
            delay={0.7}
            className="flex w-full flex-col lg:w-[670px]"
          >
            {smallCards?.map((story, index) => {
              return (
                <Link
                  key={index}
                  href={`/${siteSettings?.storiesRoute?.slug}/${story?.slug}`}
                  target={openLinkInNewTab ? "_blank" : undefined}
                  rel={openLinkInNewTab ? "noopener noreferrer" : undefined}
                  className={cn(
                    "group border-b-light-gray fade-to-top flex flex-row items-center gap-5 border-b py-6 last:hidden lg:last:flex",
                    index === 0 && "pt-0",
                    index === smallCards.length - 1 && "border-none"
                  )}
                >
                  {story?.featuredImage?.url && (
                    <Image
                      src={resolveMediaFormatUrl(story?.featuredImage, "small")}
                      alt={story?.title ?? `Small Card Image ${index + 1}`}
                      height={150}
                      width={230}
                      className="h-[92px] max-w-[164px] object-cover lg:h-[150px] lg:max-w-[230px]"
                    />
                  )}
                  <div className="group-hover:decoration-deep-blue flex flex-col gap-2 group-hover:underline">
                    <h3 className="universal-overline text-dark-gray">
                      {story?.category?.name}
                    </h3>
                    <p className="text-deep-blue lg:desktop-label-s mobile-label-s line-clamp-3 lg:h-[87px]">
                      {story?.title}
                    </p>
                  </div>
                </Link>
              );
            })}
          </GSAPFade>
        )}
      </div>
    </View>
  );
}
