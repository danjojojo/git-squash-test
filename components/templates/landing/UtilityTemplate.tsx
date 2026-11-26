import { notFound } from "next/navigation";
import { SecondaryHero } from "@/components/client/hero/SecondaryHero";
import { ArticleContent } from "@/components/server/article/ArticleContent";
import type { LandingPageDataProps } from "@/types/pages/landing.types";
import { ImageTextBlock } from "@/components/server/blocks/ImageTextBlock";
import { ResourcesSection } from "@/components/server/sections/ResourcesSection";

export function UtilityTemplate({ data }: LandingPageDataProps) {
  if (!data || !data.utilityContent || data.utilityContent?.length === 0)
    return notFound();

  const header = data.utilityContent.find(
    (section) => section?.__typename === "ComponentHeroUtilityHero"
  );

  const utilityContent = data.utilityContent.filter(
    (section) => section?.__typename !== "ComponentHeroUtilityHero"
  );

  return (
    <>
      {header && (
        <SecondaryHero
          overline={header?.text?.overline}
          title={header?.text?.title}
          subtitle=""
          breadcrumbs={[{ label: data.title }]}
        />
      )}
      {utilityContent.length > 0 && (
        <div className="w-full bg-white">
          {data.utilityContent.map((section, index) => {
            switch (section?.__typename) {
              case "ComponentArticleArticleContent":
                return (
                  <div
                    key={index}
                    className="mx-auto max-w-[900px] py-10 lg:py-16"
                  >
                    <ArticleContent data={section} />
                  </div>
                );
              case "ComponentBlockImageText":
                return <ImageTextBlock key={index} data={section} />;
              case "ComponentSectionResources":
                return <ResourcesSection key={index} data={section} />;
              default:
                return null;
            }
          })}
        </div>
      )}
    </>
  );
}
