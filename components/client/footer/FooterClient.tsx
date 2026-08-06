"use client";

import Link from "next/link";
import Image from "next/image";
import { resolveMediaUrl } from "@/lib/url.util";
import { CTA } from "@/components/shared/CTA";
import { Overline } from "@/components/shared/Overline";
import { SocialLinks } from "@/components/shared/SocialLinks";
import { Credits } from "./Credits";
import type {
  FooterClientProps,
  FooterPageItem,
  FooterServiceItem,
} from "@/types/layout/footer.types";
import { SecondaryHeroLine } from "@/lib/lines/secondary-hero-line.util";

function NavColumn({
  title,
  links,
  linkPrefix = "",
}: {
  title: string;
  links: (FooterPageItem | FooterServiceItem)[];
  linkPrefix?: string;
}) {
  return (
    <div className="flex flex-col gap-4">
      <p className="desktop-label-m text-ac-white max-lg:text-[18px] max-lg:leading-[1.2] max-lg:tracking-[-0.9px]">
        {title}
      </p>
      <ul className="flex flex-col gap-4 max-lg:gap-2">
        {links.map((item) => (
          <li key={item.slug}>
            <Link
              href={`${linkPrefix}/${item.slug}`}
              className="universal-button-l text-ac-white hover:text-light-blue focus-visible:ring-ac-white rounded capitalize transition-colors outline-none focus-visible:ring-2"
            >
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function FooterClient({ footer, socials }: FooterClientProps) {
  const safePages = (footer.pages?.filter(Boolean) ?? []) as FooterPageItem[];
  const safeServices = (footer.services?.filter(Boolean) ??
    []) as FooterServiceItem[];
  const safeSocials = socials ?? null;

  const logoSrc = footer.logo ? resolveMediaUrl(footer.logo.url) : null;
  const logoAlt = footer.logo?.alternativeText ?? "AC Logistics";

  const ctaHref = footer.cta
    ? footer.cta.link.redirectionType === "Page" && footer.cta.link.page?.slug
      ? `/${footer.cta.link.page.slug}`
      : (footer.cta.link.url ?? "#")
    : "#";

  return (
    <footer className="bg-dark-blue text-ac-white relative h-full overflow-hidden">
      <SecondaryHeroLine />

      <div className="px-4 py-[60px] lg:py-15 lg:pr-10 lg:pl-[155px]">
        {footer.text && (
          <div className="mb-10 flex max-w-[900px] flex-col gap-6">
            <Overline text={footer.text.overline} />
            <h2 className="desktop-heading-m text-ac-white max-lg:mobile-heading-m max-w-[343px] lg:max-w-full">
              {footer.text.title}
            </h2>
            {footer.cta && (
              <div className="lg:hidden">
                <CTA
                  as="link"
                  type="Page"
                  href={ctaHref}
                  newTab={footer.cta.link.newTab}
                  label={footer.cta.label}
                  variant="secondary"
                />
              </div>
            )}
          </div>
        )}

        <div className="relative flex h-full flex-col gap-10 lg:flex lg:flex-row lg:items-start lg:justify-between lg:gap-0">
          {footer.cta && (
            <div className="hidden flex-col items-start gap-10 lg:flex">
              {safeSocials && <SocialLinks socials={safeSocials} />}
              <CTA
                as="link"
                type="Page"
                href={ctaHref}
                newTab={footer.cta.link.newTab}
                label={footer.cta.label}
                variant="secondary"
              />
            </div>
          )}

          {logoSrc && (
            <div className="relative order-3 lg:absolute lg:bottom-0 lg:left-0 lg:order-none">
              <Image
                src={logoSrc}
                alt={logoAlt}
                className="h-[63px] w-auto object-contain lg:h-[139px]"
                height={139}
                width={438}
              />
            </div>
          )}

          <div className="order-1 grid grid-cols-1 gap-10 lg:order-none lg:w-[785px] lg:shrink-0 lg:grid-cols-[325px_minmax(0,1fr)] lg:gap-x-5 lg:gap-y-5">
            {safePages.length > 0 && (
              <NavColumn
                title={footer.pagesTitle}
                links={safePages}
                linkPrefix=""
              />
            )}
            {safeServices.length > 0 && (
              <NavColumn
                title={footer.servicesTitle}
                links={safeServices}
                linkPrefix="/services"
              />
            )}
          </div>

          {safeSocials && (
            <div className="order-4 lg:order-none lg:hidden">
              <SocialLinks socials={safeSocials} />
            </div>
          )}
        </div>

        <Credits
          copyright={footer.copyright}
          privacyPolicyPage={footer.privacyPolicyPage}
          termsOfServicePage={footer.termsOfServicePage}
          cookieSettingsPage={footer.cookieSettingsPage}
        />
      </div>
    </footer>
  );
}
