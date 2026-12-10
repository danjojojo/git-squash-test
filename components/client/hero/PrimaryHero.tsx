"use client";

import Image from "next/image";
import { CTA } from "@/components/shared/CTA";
import { getCtaHref } from "@/lib/route.util";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { PrimaryHeroLine } from "@/lib/lines/primary-hero-line.util";
import { resolveMediaFormatUrl, resolveMediaUrl } from "@/lib/url.util";
import type { PrimaryHeroProps } from "@/types/hero/primary-hero.types";

export function PrimaryHero({ data }: PrimaryHeroProps) {
  if (!data) return null;

  const { text, cta, certifications, backgroundMedia } = data;

  const ctaHref = getCtaHref(cta);
  return (
    <section className="relative flex min-h-screen w-full flex-col overflow-hidden sm:min-h-full md:min-h-full lg:min-h-full">
      {backgroundMedia?.url && (
        <div className="absolute inset-0 z-1 bg-black opacity-30" />
      )}
      {backgroundMedia?.mime.startsWith("image") && backgroundMedia?.url && (
        <Image
          src={resolveMediaUrl(backgroundMedia.url)}
          alt="Hero banner"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover"
          loading="eager"
        />
      )}
      {backgroundMedia?.mime.startsWith("video") && backgroundMedia?.url && (
        <>
          <link
            rel="preload"
            as="video"
            href={resolveMediaUrl(backgroundMedia.url)}
            fetchPriority="high"
          />
          <video
            src={resolveMediaUrl(backgroundMedia.url)}
            className="absolute inset-0 size-full object-cover"
            autoPlay
            muted
            playsInline
            loop
            preload="auto"
          />
        </>
      )}
      <GSAPFade
        flow="fade-to-top"
        stagger={0.1}
        className="fade-to-top relative z-3 mx-auto flex h-full w-full max-w-[1440px] flex-1 flex-col justify-between gap-10 pt-[80px] lg:pt-[140px]"
      >
        <div className="flex flex-col gap-10 px-4 lg:px-10">
          {text?.title && (
            <h1 className="text-ac-white xl:desktop-heading-l lg:desktop-heading-m mobile-heading-l fade-to-top lg:min-h-[208px]">
              {text.title}
            </h1>
          )}
          <div className="flex flex-col items-center gap-[54px] lg:flex-row lg:justify-between">
            <div className="flex flex-row gap-6 lg:gap-[70px]">
              {certifications &&
                certifications.length > 0 &&
                certifications.map((certification, index) => {
                  if (!certification?.logo?.url) return null;
                  return (
                    <Image
                      src={resolveMediaFormatUrl(certification?.logo, "small")}
                      alt={certification?.title ?? `Certification ${index + 1}`}
                      width={100}
                      height={100}
                      className="fade-to-top h-[80px] w-auto lg:h-[100px]"
                      key={index}
                    />
                  );
                })}
            </div>
            <div className="flex flex-col gap-6 lg:max-w-[440px]">
              {text?.subtitle ? (
                <p className="text-ac-white universal-body-l fade-to-top">
                  {text.subtitle}
                </p>
              ) : (
                <div
                  aria-hidden="true"
                  className="hidden lg:block lg:min-h-[167px]"
                />
              )}
              {cta && (
                <CTA
                  as="link"
                  variant="primary"
                  label={cta?.label || "Get in Touch"}
                  newTab={cta?.link?.newTab}
                  href={ctaHref}
                  className="fade-to-top w-fit"
                />
              )}
            </div>
          </div>
        </div>
        <div className="relative flex h-[100px] w-full flex-row gap-y-[35px] pl-4 lg:flex-1 lg:flex-col lg:px-10">
          {text?.tagline && (
            <p className="text-ac-white universal-body-l fade-to-top max-w-[250px] pb-[35px] text-left lg:mx-auto lg:max-w-[209px] lg:pb-0 lg:text-center">
              {text.tagline}
            </p>
          )}
          <PrimaryHeroLine className="fade-to-top flex-1" />
        </div>
      </GSAPFade>
    </section>
  );
}
