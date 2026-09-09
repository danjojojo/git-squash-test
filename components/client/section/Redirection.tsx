"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { CTA } from "@/components/shared/CTA";
import { getCtaHref } from "@/lib/route.util";
import { View } from "@/components/layout/View";
import { resolveMediaFormatUrl } from "@/lib/url.util";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { Overline } from "@/components/shared/Overline";
import { RedirectionSectionProps } from "@/types/sections/redirection.types";

export function Redirection({ data }: RedirectionSectionProps) {
  const { text, cta, featuredImage, featuredRedirection } = data;

  const config = (() => {
    const isDark = featuredRedirection?.variant === "Dark";
    const isAboutUs = featuredRedirection?.type === "About_Us";
    const isIndustry = featuredRedirection?.type === "Industry";

    const featured = isIndustry
      ? featuredRedirection?.industry
      : featuredRedirection?.service;

    const card = featuredRedirection?.card ?? null;

    const ctaType = isIndustry ? "Industry" : "Service";
    const featuredLabel = isAboutUs
      ? (featuredRedirection?.card?.text?.overline ?? "Featured")
      : isIndustry
        ? "Featured Industry"
        : "Featured Service";
    const featuredSlug = featured?.slug ? `/${featured.slug}` : "#";

    const ctaHref = getCtaHref(cta);

    return {
      isDark,
      isAboutUs,
      isIndustry,
      featured,
      card,
      ctaType,
      featuredLabel,
      featuredSlug,
      ctaHref,
    };
  })();

  return (
    <section
      className={cn(
        config.isDark ? "bg-ac-white" : "bg-light-blue",
        "w-full px-4 py-10 lg:px-10 lg:py-20"
      )}
    >
      <View className="mx-auto flex w-full flex-col justify-between gap-10 lg:flex-row lg:items-start lg:gap-20">
        {/* Left: text block */}
        <GSAPFade
          flow="fade-to-top"
          stagger={0.2}
          className="flex flex-col gap-6 lg:max-w-[520px] lg:shrink-0"
        >
          {text && (
            <>
              <div className="flex flex-col gap-6">
                <Overline
                  text={text.overline}
                  variant="dark"
                  className="fade-to-top"
                />
                <h2 className="mobile-heading-s lg:desktop-heading-s text-deep-blue fade-to-top">
                  {text.title}
                </h2>
                {text.subtitle && (
                  <p className="desktop-label-s text-charcoal-gray fade-to-top">
                    {text.subtitle}
                  </p>
                )}
              </div>
            </>
          )}

          {cta && (
            <div>
              <CTA
                as="link"
                type="Page"
                href={config.ctaHref}
                label={cta.label}
                variant="primary"
                newTab={cta.link.newTab}
                className="fade-to-top"
              />
            </div>
          )}
        </GSAPFade>

        {/* Right: image + featured card */}
        <div className=":justify-end relative flex flex-col xl:h-[575.64px] xl:flex-row">
          {/* Featured image */}
          <GSAPFade
            flow="fade-to-top"
            className="relative mx-auto h-[219px] w-[253px] overflow-hidden sm:w-[253px] md:w-full xl:h-[480px] xl:w-[555px]"
          >
            <Image
              src={resolveMediaFormatUrl(featuredImage, 'medium')}
              alt={featuredImage.alternativeText ?? ""}
              fill
              className="fade-to-top object-cover"
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
          </GSAPFade>

          <GSAPFade flow="fade-to-top" delay={0.6}>
            {/* Featured card — overlaps bottom of image on desktop */}
            {featuredRedirection &&
              (config.isAboutUs ? config.card : config.featured) && (
                <div
                  className={cn(
                    config.isDark
                      ? "bg-ayala-blue text-ac-white"
                      : "bg-ac-white text-deep-blue",
                    "fade-to-top block p-6 xl:absolute xl:top-[281.64px] xl:left-[-150.64px] xl:w-[440px]"
                  )}
                >
                  <div className="flex flex-col gap-4">
                    <span
                      className={cn(
                        config.isDark ? "text-ac-white" : "text-charcoal-gray",
                        "universal-overline"
                      )}
                    >
                      {config.featuredLabel}
                    </span>
                    {config.isAboutUs && config.card ? (
                      <>
                        {config.card.text && (
                          <>
                            <p
                              className={cn(
                                config.isDark
                                  ? "text-ac-white"
                                  : "text-deep-blue",
                                "mobile-label-l lg:desktop-label-l"
                              )}
                            >
                              {config.card.text.title}
                            </p>
                            {config.card.text.subtitle && (
                              <p
                                className={cn(
                                  config.isDark
                                    ? "text-ac-white"
                                    : "text-charcoal-gray",
                                  "universal-body-m"
                                )}
                              >
                                {config.card.text.subtitle}
                              </p>
                            )}
                          </>
                        )}
                        {config.card.cta && (
                          <CTA
                            as="link"
                            type="Page"
                            href={getCtaHref(config.card.cta)}
                            newTab={config.card.cta.link.newTab}
                            label={config.card.cta.label}
                            variant={config.isDark ? "secondary" : "primary"}
                            className="w-fit"
                          />
                        )}
                      </>
                    ) : (
                      config.featured && (
                        <>
                          <p
                            className={cn(
                              config.isDark
                                ? "text-ac-white"
                                : "text-deep-blue",
                              "mobile-label-l lg:desktop-label-l"
                            )}
                          >
                            {config.featured.title}
                          </p>
                          {config.featured.excerpt && (
                            <p
                              className={cn(
                                config.isDark
                                  ? "text-ac-white"
                                  : "text-charcoal-gray",
                                "universal-body-m"
                              )}
                            >
                              {config.featured.excerpt}
                            </p>
                          )}
                          <CTA
                            as="link"
                            type={config.isIndustry ? "Industry" : "Service"}
                            href={config.featuredSlug}
                            newTab={true}
                            label={featuredRedirection.ctaLabel ?? "Learn More"}
                            variant={config.isDark ? "secondary" : "primary"}
                            className="w-fit"
                          />
                        </>
                      )
                    )}
                  </div>
                </div>
              )}
          </GSAPFade>
        </div>
      </View>
    </section>
  );
}
