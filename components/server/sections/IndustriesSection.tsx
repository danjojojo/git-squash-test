import { CTA } from "@/components/shared/CTA";
import { Overline } from "@/components/shared/Overline";
import type { IndustriesProps } from "@/types/sections/industries.types";
import Image from "next/image";
import Link from "next/link";
import { resolveMediaUrl } from "@/lib/url.util";
import { getSiteSettings } from "@/services/layout.service";
import { ArrowRight } from "lucide-react";

export async function IndustriesSection({ data }: IndustriesProps) {
  if (!data) return null;
  const { text, cta, industries } = data;

  const siteSettings = await getSiteSettings();

  const ctaHref =
    cta?.link?.redirectionType === "Page"
      ? `/${cta.link.page?.slug ?? ""}`
      : (cta?.link?.url ?? "#");

  return (
    <section className="bg-ayala-blue w-full">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-center gap-6 px-4 py-10 lg:gap-16 lg:px-10 lg:py-20">
        <div className="flex max-w-[900px] flex-col items-center justify-center gap-6">
          <Overline text={text?.overline} />
          <h2 className="lg:desktop-heading-s mobile-heading-s text-ac-white text-center">
            {text?.title}
          </h2>
          <CTA
            as="link"
            label={cta?.label || "Explore Industries"}
            newTab={cta?.link?.newTab}
            variant="secondary"
            href={ctaHref}
            className="hidden border-none bg-white lg:flex"
          />
        </div>
        {industries && industries.length > 0 && (
          <div className="flex h-full w-full flex-row flex-wrap items-center justify-center gap-5">
            {industries.map((industry, index) => {
              if (!industry) return null;
              const { slug, featuredImage, title } = industry;
              return (
                <Link
                  href={`/${siteSettings?.industriesRoute?.slug}/${slug}`}
                  className="group bg-ac-white flex h-full w-full max-w-[311px] flex-col gap-2 border p-4 lg:h-[254px] lg:max-w-[324.75px] lg:p-6"
                  key={index}
                >
                  <div className="bg-light-blue text-ayala-blue relative flex size-[88px] min-h-[88px] items-center justify-center rounded-full">
                    {featuredImage?.url && (
                      <Image
                        src={resolveMediaUrl(featuredImage.url)}
                        alt={title}
                        fill
                        className="overflow-hidden rounded-full object-cover"
                      />
                    )}
                  </div>
                  <div className="flex h-full flex-col justify-between lg:flex-row">
                    <div className="flex max-w-[328px] flex-col gap-6">
                      <p className="lg:heading-xxs mobile-heading-xxs text-deep-blue lg:line-clamp-3 line-clamp-2">
                        {title}
                      </p>
                    </div>
                    <button className="border-ayala-blue text-ayala-blue group-hover:bg-ayala-blue group-hover:text-ac-white mt-auto ml-auto flex h-[48px] min-w-[48px] cursor-pointer items-center justify-center rounded-full border">
                      <ArrowRight className="size-8" strokeWidth={1} />
                    </button>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
        <CTA
          as="link"
          label={cta?.label || "Explore Industries"}
          newTab={cta?.link?.newTab}
          variant="secondary"
          href={ctaHref}
          className="flex border-none bg-white lg:hidden"
        />
      </div>
    </section>
  );
}
