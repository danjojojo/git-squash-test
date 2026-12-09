"use client";

import Link from "next/link";
import { CTA } from "@/components/shared/CTA";
import { useGlobal } from "@/contexts/global.context";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { useCookieConsent } from "@/hooks/useCookieConsent";

export function CookieModal() {
  const { cookieConsent } = useGlobal();
  const { hasAccepted, isPending, acceptAll, rejectAll, isVisible } =
    useCookieConsent();

  if (hasAccepted || !isVisible || isPending) return null;

  const title =
    cookieConsent?.title ?? "We Use Cookies to Improve Your Experience";
  const description =
    cookieConsent?.description ??
    "These help us understand how you use our site, so we can serve you better—no spam, just smoother browsing.";

  return (
    <GSAPFade
      flow="fade-to-top"
      delay={2}
      className="fixed right-0 bottom-0 z-50 flex items-center justify-center p-6 opacity-0"
    >
      {/* Modal content */}
      <div className="fade-to-top relative w-full bg-white p-6 shadow-xl md:w-[440px] lg:w-[440px]">
        <div className="flex flex-col gap-6">
          {/* Header */}
          <div className="flex flex-col gap-6">
            <h2 className="lg:desktop-label-m mobile-label-m text-deep-blue font-light">
              {title}
            </h2>

            {/* Body text */}
            <div className="universal-body-m text-charcoal-gray">
              <p className="whitespace-pre-line">
                {description}{" "}
                <span>
                  Read our{" "}
                  <PageLink
                    title={
                      cookieConsent?.privacyPolicyLink?.title ??
                      "Privacy Policy"
                    }
                    slug={
                      cookieConsent?.privacyPolicyLink?.slug ??
                      "/privacy-policy"
                    }
                  />{" "}
                  {cookieConsent?.termsAndConditionLink && (
                    <>
                      and{" "}
                      <PageLink
                        title={
                          cookieConsent?.termsAndConditionLink?.title ??
                          "Terms and Conditions"
                        }
                        slug={
                          cookieConsent?.termsAndConditionLink?.slug ??
                          "/terms-and-conditions"
                        }
                      />{" "}
                    </>
                  )}
                  for more details.
                </span>
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-start gap-5">
            <CTA
              as="button"
              variant="secondary"
              label="Reject All"
              showIcon={false}
              onClick={rejectAll}
            />
            <CTA
              as="button"
              variant="primary"
              label="Accept All"
              showIcon={false}
              onClick={acceptAll}
            />
          </div>
        </div>
      </div>
    </GSAPFade>
  );
}

function PageLink({ title, slug }: { title: string; slug: string }) {
  if (!title || !slug) return null;
  return (
    <Link
      href={slug ?? "#"}
      className="text-[#0433ff] underline hover:opacity-80"
    >
      {title}
    </Link>
  );
}
