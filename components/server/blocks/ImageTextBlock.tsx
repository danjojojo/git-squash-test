import Image from "next/image";
import { Overline } from "@/components/shared/Overline";
import { CTA } from "@/components/shared/CTA";
import { resolveMediaUrl, resolveLinkUrl } from "@/lib/url.util";
import { ImageTextSectionProps } from "@/types/blocks/image-text.types";

export function ImageTextBlock({ data }: ImageTextSectionProps) {
  const {
    text,
    addCta,
    cta,
    imageAsBackground,
    featuredImage,
    imageTextAlignment,
    backgroundVariant,
  } = data;

  const isTextRight = imageTextAlignment === "Left";

  if (imageAsBackground) {
    return (
      <section className="relative min-h-[720px] w-full overflow-hidden lg:min-h-[677px]">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src={resolveMediaUrl(featuredImage.url)}
            alt={featuredImage.alternativeText ?? ""}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          {/* Gradient overlay — fades toward the text side */}
          <div
            aria-hidden
            className={`absolute inset-0 ${
              !isTextRight
                ? "bg-gradient-to-l from-black/60 via-black/20 to-transparent"
                : "bg-gradient-to-r from-black/60 via-black/20 to-transparent"
            } lg:block`}
          />
          {/* Mobile overlay — fades from top */}
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/10 to-transparent lg:hidden"
          />
        </div>

        {/* Content */}
        <div
          className={`relative mx-auto flex min-h-[480px] w-full max-w-[1440px] items-end px-4 py-16 lg:min-h-[600px] lg:items-center lg:px-10 lg:py-20 ${
            !isTextRight
              ? "items-start justify-start lg:justify-end"
              : "justify-start"
          }`}
        >
          <div className="flex w-full flex-col gap-6 lg:max-w-[580px]">
            {text && (
              <>
                {text.addOverline && (
                  <Overline text={text.overline} variant="light" />
                )}
                {text.title && (
                  <h2 className="mobile-heading-s lg:desktop-heading-m text-ac-white">
                    {text.title}
                  </h2>
                )}
                {text.subtitle && (
                  <p className="mobile-label-s lg:desktop-label-s text-ac-white">
                    {text.subtitle}
                  </p>
                )}
              </>
            )}

            {addCta && cta && (
              <div>
                <CTA
                  as="link"
                  href={resolveLinkUrl(cta.link)}
                  label={cta.label}
                  variant="secondary"
                  newTab={cta.link.newTab}
                  className="border-transparent"
                />
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  // Side-by-side layout (image not as background)
  const imageFirst = !isTextRight;
  const imagePadding = imageFirst ? "lg:p-6 lg:pl-0" : "lg:p-6 lg:pr-0";

  const isBgWhite = backgroundVariant === "White";

  return (
    <section
      className={`${isBgWhite ? "bg-ac-white" : "bg-light-blue"} w-full border-none px-4 py-10 lg:px-10 lg:py-20`}
    >
      <div
        className={`mx-auto flex max-w-[1440px] flex-col gap-5 lg:items-center ${imageFirst ? "lg:flex-row" : "lg:flex-row-reverse"}`}
      >
        {/* Image — always first on mobile via CSS order */}
        <div
          className={`relative aspect-[646/485] w-full flex-1 ${!imageFirst ? "order-first lg:order-none" : ""}`}
        >
          <Image
            src={resolveMediaUrl(featuredImage.url)}
            alt={featuredImage.alternativeText ?? ""}
            fill
            className={`object-cover ${imagePadding}`}
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col items-center gap-6 text-center lg:items-start lg:text-left">
          {text && (
            <>
              {text.addOverline && (
                <Overline text={text.overline} variant="dark" />
              )}
              {text.title && (
                <h2 className="mobile-heading-m lg:desktop-heading-m text-deep-blue">
                  {text.title}
                </h2>
              )}
              {text.subtitle && (
                <p className="mobile-label-s lg:desktop-label-s text-charcoal-gray">
                  {text.subtitle}
                </p>
              )}
            </>
          )}

          {addCta && cta && (
            <div>
              <CTA
                as="link"
                href={resolveLinkUrl(cta.link)}
                label={cta.label}
                variant="secondary"
                newTab={cta.link.newTab}
                className="bg-transparent"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
