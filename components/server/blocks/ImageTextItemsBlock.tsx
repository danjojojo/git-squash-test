import Image from "next/image";
import { Overline } from "@/components/shared/Overline";
import { resolveMediaUrl } from "@/lib/url.util";
import { Enum_Componentcardcardicon_Icon } from "@/lib/graphql/generated/graphql";
import { IconShape } from "@/lib/icons.util";
import { ImageTextItemsSectionProps } from "@/types/blocks/image-text-items.types";

function CardIcon({ icon }: { icon: Enum_Componentcardcardicon_Icon | null }) {
  return (
    <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ayala-blue p-2">
      <IconShape icon={icon} />
    </div>
  );
}

export function ImageTextItemsBlock({ data }: ImageTextItemsSectionProps) {
  const { text, featuredImage, items } = data;

  return (
    <section className="w-full bg-ac-white">
      <div className="flex flex-col lg:flex-row">
        {/* Featured image */}
        <div className="relative aspect-[3/4] w-full lg:aspect-auto lg:min-h-[600px] lg:w-[45%] lg:shrink-0">
          <Image
            src={resolveMediaUrl(featuredImage.url)}
            alt={featuredImage.alternativeText ?? ""}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 45vw"
          />
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col justify-center gap-6 px-4 py-10 lg:px-10 lg:py-20">
          {text && (
            <div className="flex flex-col gap-6">
              <Overline text={text.overline} variant="dark" />
              <h2 className="mobile-heading-xs lg:desktop-heading-xs text-deep-blue">
                {text.title}
              </h2>
            </div>
          )}

          {items && items.length > 0 && (
            <ul className="flex flex-col">
              {items.map((item, index) => {
                if (!item) return null;
                return (
                  <li key={item.id}>
                    {index > 0 && (
                      <div className="h-px w-full bg-light-gray" aria-hidden />
                    )}
                    <div className="flex items-start gap-4 py-6">
                      <CardIcon icon={item.icon} />
                      {item.text && (
                        <div className="flex flex-col gap-2">
                          <p className="mobile-label-s lg:desktop-label-s text-deep-blue">
                            {item.text.title}
                          </p>
                          <p className="universal-body-m text-charcoal-gray">
                            {item.text.subtitle}
                          </p>
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
