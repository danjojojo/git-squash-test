import Image from "next/image";
import { cn } from "@/lib/utils";
import { View } from "@/components/layout/View";
import { resolveMediaFormatUrl } from "@/lib/url.util";
import { ArticleTitleParagraphImageSectionProps } from "@/types/article/article-title-paragraph-image.types";

export function ArticleTitleParagraphImage({
  data,
}: ArticleTitleParagraphImageSectionProps) {
  const { title, paragraph, image, articleTitleParagraphImageAlignment } = data;
  const isRight = articleTitleParagraphImageAlignment === "Right";

  return (
    <section className="w-full bg-white px-4 py-6 lg:px-0">
      <View
        className={cn(
          "mx-auto flex w-full flex-col items-start gap-10 lg:flex-row lg:items-center lg:gap-10",
          isRight ? "lg:flex-row-reverse" : ""
        )}
      >
        {/* Media */}
        <div className="relative h-[375px] w-full shrink-0 lg:h-[543px] lg:flex-1">
          <Image
            src={resolveMediaFormatUrl(image, 'medium')}
            alt={image.alternativeText ?? ""}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        {/* Text */}
        <div className="flex flex-col gap-6 break-words lg:flex-1">
          <h2 className="mobile-heading-xs text-deep-blue lg:desktop-heading-xs">
            {title}
          </h2>
          <p className="universal-body-l text-charcoal-gray">{paragraph}</p>
        </div>
      </View>
    </section>
  );
}
