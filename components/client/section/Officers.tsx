"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Overline } from "@/components/shared/Overline";
import { CTA } from "@/components/shared/CTA";
import { OfficerModal } from "@/components/client/officers/OfficerModal";
import { resolveMediaUrl } from "@/lib/url.util";
import type { OfficersProps } from "@/types/sections/officers.types";
import type { OfficerFragmentFragment } from "@/lib/graphql/generated/graphql";
import { SecondaryHeroLine } from "@/lib/lines/secondary-hero-line.util";

function OfficerCard({ officer }: { officer: OfficerFragmentFragment }) {
  const { name, position, profilePicture } = officer;

  return (
    <div className="flex flex-col items-center gap-4 bg-white p-6 lg:h-[414px]">
      <div className="relative size-44 shrink-0 overflow-hidden rounded-full">
        <Image
          src={resolveMediaUrl(profilePicture.url)}
          alt={profilePicture.alternativeText ?? name}
          fill
          className="object-cover"
          sizes="176px"
        />
      </div>
      <div className="flex flex-col items-center justify-between gap-4 h-full">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="mobile-label-l lg:desktop-label-l text-deep-blue">
            {name}
          </p>
          <p className="universal-body-l text-charcoal-gray line-clamp-2">{position}</p>
        </div>
        <div>
          <OfficerModal
            officer={officer}
            trigger={
              <button className="border-ayala-blue hover:bg-ayala-blue flex size-12 cursor-pointer items-center justify-center rounded-full border transition-colors [&:hover>svg]:text-white">
                <ArrowRight
                  className="text-ayala-blue size-8 transition-colors"
                  strokeWidth={1}
                />
              </button>
            }
          />
        </div>
      </div>
    </div>
  );
}

export function Officers({ data }: OfficersProps) {
  const { text, cta, officers } = data;

  if (!officers || officers.length === 0) return null;

  const ctaHref =
    cta?.link?.redirectionType === "Page"
      ? `/${cta.link.page?.slug ?? ""}`
      : (cta?.link?.url ?? "#");

  return (
    <section className="bg-ayala-blue relative w-full overflow-hidden">
      <SecondaryHeroLine />
      <div className="relative z-3 mx-auto flex max-w-[1440px] flex-col items-center gap-10 px-4 py-16 lg:py-20">
        {(text || cta) && (
          <div className="flex flex-col items-center gap-6 text-center">
            {text && (
              <>
                <Overline text={text.overline} variant="light" />
                <h2 className="mobile-heading-m lg:desktop-heading-m text-ac-white">
                  {text.title}
                </h2>
              </>
            )}
            {cta && (
              <CTA
                as="link"
                href={ctaHref}
                label={cta.label}
                variant="secondary"
                newTab={cta.link.newTab}
                className="px-5 py-2 lg:px-6 lg:py-4"
              />
            )}
          </div>
        )}

        <div className="flex w-full flex-wrap justify-center gap-5">
          {officers.map((officer, index) => {
            if (!officer) return null;
            return (
              <div
                key={officer.name + index}
                className="w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]"
              >
                <OfficerCard officer={officer} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
