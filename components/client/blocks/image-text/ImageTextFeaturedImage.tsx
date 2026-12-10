import Image from "next/image";
import { cn } from "@/lib/utils";
import { CTA } from "@/components/shared/CTA";
import { View } from "@/components/layout/View";
import { Overline } from "@/components/shared/Overline";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { resolveMediaFormatUrl } from "@/lib/url.util";
import type { ImageTextSectionProps } from "@/types/blocks/image-text.types";

export function ImageTextFeaturedImage({ data }: ImageTextSectionProps) {
  const {
    text,
    addCta,
    cta,
    featuredImage,
    imageTextAlignment,
    backgroundVariant,
    imageFit,
  } = data;

  const isTextRight = imageTextAlignment === "Left";
  const imageFirst = !isTextRight;
  const imagePadding = imageFirst ? "lg:p-6 lg:pl-0" : "lg:p-6 lg:pr-0";
  const isBgWhite = backgroundVariant === "White";
  const isImageContain = imageFit === "contain";

  return (
    <section
      className={cn(
        isBgWhite ? "bg-ac-white" : "bg-light-blue",
        "w-full border-none px-4 py-10 lg:px-10 lg:py-20"
      )}
    >
      <View
        className={cn(
          imageFirst ? "lg:flex-row" : "lg:flex-row-reverse",
          "mx-auto flex flex-col gap-5 lg:items-center"
        )}
      >
        {/* Image — always first on mobile via CSS order */}
        <GSAPFade
          flow="fade-to-top"
          delay={0.2}
          className={cn(
            !imageFirst && "order-first lg:order-none",
            "relative aspect-[646/485] w-full flex-1"
          )}
        >
          <Image
            src={resolveMediaFormatUrl(featuredImage, "medium")}
            alt={featuredImage.alternativeText ?? ""}
            fill
            className={cn(
              imagePadding,
              "fade-to-top",
              isImageContain ? "object-contain" : "object-cover"
            )}
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </GSAPFade>

        {/* Content */}
        <GSAPFade
          flow="fade-to-top"
          stagger={0.3}
          className="flex flex-1 flex-col items-start gap-6 text-left"
        >
          {text && (
            <>
              {text.addOverline && (
                <Overline
                  text={text.overline}
                  variant="dark"
                  className="fade-to-top"
                />
              )}
              {text.title && (
                <h2 className="mobile-heading-m lg:desktop-heading-m text-deep-blue fade-to-top">
                  {text.title}
                </h2>
              )}
              {text.subtitle && (
                <p className="mobile-label-s lg:desktop-label-s text-charcoal-gray fade-to-top whitespace-pre-line">
                  {text.subtitle}
                </p>
              )}
            </>
          )}

          {addCta && cta && (
            <CTA
              as="full"
              data={cta}
              variant="secondary"
              className="fade-to-top w-fit bg-transparent"
            />
          )}
        </GSAPFade>
      </View>
    </section>
  );
}
