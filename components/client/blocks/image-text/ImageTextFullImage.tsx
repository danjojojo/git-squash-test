import Image from "next/image";
import { cn } from "@/lib/utils";
import { CTA } from "@/components/shared/CTA";
import { View } from "@/components/layout/View";
import { Overline } from "@/components/shared/Overline";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { resolveLinkUrl, resolveMediaFormatUrl } from "@/lib/url.util";
import type { ImageTextSectionProps } from "@/types/blocks/image-text.types";

export function ImageTextFullImage({ data }: ImageTextSectionProps) {
  const { text, addCta, cta, featuredImage, imageTextAlignment } = data;

  const isTextRight = imageTextAlignment === "Left";

  return (
    <section className="relative min-h-[720px] w-full overflow-hidden lg:min-h-[677px]">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src={resolveMediaFormatUrl(featuredImage, "large")}
          alt={featuredImage.alternativeText ?? ""}
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        {/* Gradient overlay — fades toward the text side */}
        <div
          aria-hidden
          className={cn(
            "absolute inset-0 lg:block",
            !isTextRight
              ? "bg-gradient-to-l from-black/60 via-black/20 to-transparent"
              : "bg-gradient-to-r from-black/60 via-black/20 to-transparent"
          )}
        />
        {/* Mobile overlay — fades from top */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/10 to-transparent lg:hidden"
        />
      </div>

      {/* Content */}
      <GSAPFade flow="fade-to-top" stagger={0.3}>
        <View
          className={cn(
            "relative mx-auto flex min-h-[480px] w-full items-end px-4 py-16 lg:min-h-[600px] lg:items-center lg:px-10 lg:py-20",
            !isTextRight
              ? "items-start justify-start lg:justify-end"
              : "justify-start"
          )}
        >
          <div className="flex w-full flex-col gap-6 lg:max-w-[580px]">
            {text && (
              <>
                {text.addOverline && (
                  <Overline
                    text={text.overline}
                    variant="light"
                    className="fade-to-top"
                  />
                )}
                {text.title && (
                  <h2 className="mobile-heading-s lg:desktop-heading-m text-ac-white fade-to-top">
                    {text.title}
                  </h2>
                )}
                {text.subtitle && (
                  <p className="mobile-label-s lg:desktop-label-s text-ac-white fade-to-top whitespace-pre-line">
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
                  className="fade-to-top border-transparent"
                />
              </div>
            )}
          </div>
        </View>
      </GSAPFade>
    </section>
  );
}
