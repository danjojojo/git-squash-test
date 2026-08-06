"use client";

import { Overline } from "@/components/shared/Overline";
import { CTA } from "@/components/shared/CTA";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { SecondaryHeroProps } from "@/types/hero/secondary-hero.types";
import { SecondaryHeroLine } from "@/lib/lines/secondary-hero-line.util";
import { cn } from "@/lib/utils";

export function SecondaryHero(props: SecondaryHeroProps) {
  const { breadcrumbs, overline, title, cta, subtitle, variant } = props;

  const getBgColor = () => {
    if (!variant) return "bg-ayala-blue";
    switch (variant) {
      case "deep-blue":
        return "bg-deep-blue";
      case "dark-blue":
        return "bg-dark-blue";
      case "blue":
      default:
        return "bg-ayala-blue";
    }
  };

  return (
    <section
      className={cn(
        getBgColor(),
        "border-ac-white w-full border-b"
      )}
    >
      <div className="relative mx-auto w-full">
        <SecondaryHeroLine />

        {breadcrumbs && breadcrumbs.length > 0 && (
          <div className="relative z-1 mr-2 border-b border-white lg:mr-0 lg:ml-20">
            <Breadcrumbs breadcrumbs={breadcrumbs} />
          </div>
        )}

        <div className="relative">
          <div className="flex flex-col items-center justify-center px-10 pt-16 pb-[116px] text-center">
            <div className="flex w-full max-w-[785px] flex-col items-center gap-6">
              <div className="flex w-full flex-col items-center gap-6">
                <Overline text={overline} />
                <h1 className="lg:desktop-heading-m mobile-heading-m text-ac-white w-full">
                  {title}
                </h1>
              </div>

              {subtitle && (
                <p className="desktop-label-s text-ac-white lg:max-w-[554px]">
                  {subtitle}
                </p>
              )}

              {cta && (
                <CTA
                  as="link"
                  label={cta.label}
                  variant="secondary"
                  newTab={cta.link.newTab}
                  type="Page"
                  href={`/${cta.link.redirectionType === "Page" ? cta.link.page?.slug : cta.link.url || "#"}`}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
