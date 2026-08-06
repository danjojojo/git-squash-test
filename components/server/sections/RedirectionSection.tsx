import Image from "next/image";
import { Overline } from "@/components/shared/Overline";
import { CTA } from "@/components/shared/CTA";
import { resolveMediaUrl } from "@/lib/url.util";
import { RedirectionSectionProps } from "@/types/sections/redirection.types";

export function RedirectionSection({ data }: RedirectionSectionProps) {
  const { text, cta, featuredImage, featuredRedirection } = data;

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

  const ctaHref =
    cta?.link?.redirectionType === "Page"
      ? `/${cta.link.page?.slug ?? ""}`
      : (cta?.link?.url ?? "#");

  return (
    <section
      className={`w-full px-4 py-10 lg:px-10 lg:py-20 ${isDark ? "bg-ac-white" : "bg-light-blue"}`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-10 lg:flex-row lg:items-start lg:gap-20">
        {/* Left: text block */}
        <div className="flex flex-col gap-6 lg:max-w-[520px] lg:shrink-0">
          {text && (
            <>
              <div className="flex flex-col gap-6">
                <Overline text={text.overline} variant="dark" />
                <h2 className="mobile-heading-s lg:desktop-heading-s text-deep-blue">
                  {text.title}
                </h2>
              </div>
              {text.subtitle && (
                <p className="desktop-label-s text-charcoal-gray">
                  {text.subtitle}
                </p>
              )}
            </>
          )}
          {cta && (
            <div>
              <CTA
                as="link"
                type="Page"
                href={ctaHref}
                label={cta.label}
                variant="primary"
                newTab={cta.link.newTab}
              />
            </div>
          )}
        </div>

        {/* Right: image + featured card */}
        <div className=":justify-end relative flex flex-col xl:h-[575.64px] xl:flex-row">
          {/* Featured image */}
          <div className="relative mx-auto h-[219px] w-[253px] overflow-hidden sm:w-[253px] md:w-full xl:h-[480px] xl:w-[555px]">
            <Image
              src={resolveMediaUrl(featuredImage.url)}
              alt={featuredImage.alternativeText ?? ""}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
          </div>

          {/* Featured card — overlaps bottom of image on desktop */}
          {featuredRedirection && (isAboutUs ? card : featured) && (
            <div
              className={`block p-6 xl:absolute xl:top-[281.64px] xl:left-[-150.64px] xl:w-[440px] ${
                isDark
                  ? "bg-ayala-blue text-ac-white"
                  : "bg-ac-white text-deep-blue"
              }`}
            >
              <div className="flex flex-col gap-4">
                <span
                  className={`universal-overline ${isDark ? "text-ac-white" : "text-charcoal-gray"}`}
                >
                  {featuredLabel}
                </span>
                {isAboutUs && card ? (
                  <>
                    {card.text && (
                      <>
                        <p
                          className={`mobile-label-l lg:desktop-label-l ${isDark ? "text-ac-white" : "text-deep-blue"}`}
                        >
                          {card.text.title}
                        </p>
                        {card.text.subtitle && (
                          <p
                            className={`universal-body-m ${isDark ? "text-ac-white" : "text-charcoal-gray"}`}
                          >
                            {card.text.subtitle}
                          </p>
                        )}
                      </>
                    )}
                    {card.cta && (
                      <CTA
                        as="link"
                        type="Page"
                        href={
                          card.cta.link.redirectionType === "Page"
                            ? `/${card.cta.link.page?.slug ?? ""}`
                            : (card.cta.link.url ?? "#")
                        }
                        newTab={card.cta.link.newTab}
                        label={card.cta.label}
                        variant={isDark ? "secondary" : "primary"}
                        className="w-fit"
                      />
                    )}
                  </>
                ) : (
                  featured && (
                    <>
                      <p
                        className={`mobile-label-l lg:desktop-label-l ${isDark ? "text-ac-white" : "text-deep-blue"}`}
                      >
                        {featured.title}
                      </p>
                      {featured.excerpt && (
                        <p
                          className={`universal-body-m ${isDark ? "text-ac-white" : "text-charcoal-gray"}`}
                        >
                          {featured.excerpt}
                        </p>
                      )}
                      <CTA
                        as="link"
                        type={ctaType}
                        href={featuredSlug}
                        newTab={true}
                        label={featuredRedirection.ctaLabel ?? "Learn More"}
                        variant={isDark ? "secondary" : "primary"}
                        className="w-fit"
                      />
                    </>
                  )
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
