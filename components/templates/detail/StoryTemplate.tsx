import { cn } from "@/lib/utils";
import { StoryHero } from "@/components/client/hero/StoryHero";
import { MapSection } from "@/components/server/sections/MapSection";
import { MoreStories } from "@/components/server/stories/MoreStories";
import { ArticleQuote } from "@/components/server/article/ArticleQuote";
import { ArticleVideo } from "@/components/server/article/ArticleVideo";
import { ArticleContent } from "@/components/server/article/ArticleContent";
import { ArticleTitleParagraphImage } from "@/components/server/article/ArticleTitleParagraphImage";
import type { StoryTemplateProps } from "@/types/pages/detail.types";

export function StoryTemplate({ data, title, landing }: StoryTemplateProps) {
  if (!data) return null;

  const filteredContent = data.content?.filter(
    (section) =>
      !!section?.__typename &&
      section.__typename !== "ComponentStoriesMoreStories"
  );

  const moreStories = data.content?.find(
    (section) => section?.__typename === "ComponentStoriesMoreStories"
  );

  const getArticleSectionClassName = (index: number) => {
    if (!filteredContent) {
      return "mx-auto max-w-[900px]";
    }

    const mapBefore =
      filteredContent[index - 1]?.__typename === "ComponentSectionMap";

    const mapAfter =
      filteredContent[index + 1]?.__typename === "ComponentSectionMap";

    const hasPaddingTop =
      mapBefore || (index === 0 && filteredContent.length > 0);

    const hasPaddingBottom = mapAfter || index === filteredContent.length - 1;

    return cn(
      "mx-auto max-w-[900px]",
      hasPaddingTop && "pt-10 lg:pt-16",
      hasPaddingBottom && "pb-10 lg:pb-16"
    );
  };

  return (
    <>
      <StoryHero
        overline={data?.category?.name}
        title={data?.title}
        subtitle={data?.publishedDate as string}
        breadcrumbs={[
          { label: title, href: `/${landing}` },
          { label: data.title },
        ]}
        featuredImage={data?.featuredImage}
      />
      {filteredContent && filteredContent?.length > 0 && (
        <div className="w-full bg-white">
          {filteredContent.map((section, index) => {
            switch (section?.__typename) {
              case "ComponentArticleArticleTitleParagraphImage":
                return (
                  <div
                    key={index}
                    className={getArticleSectionClassName(index)}
                  >
                    <ArticleTitleParagraphImage data={section} />
                  </div>
                );
              case "ComponentArticleArticleQuote":
                return (
                  <div
                    key={index}
                    className={getArticleSectionClassName(index)}
                  >
                    <ArticleQuote data={section} />
                  </div>
                );
              case "ComponentArticleArticleContent":
                return (
                  <div
                    key={index}
                    className={getArticleSectionClassName(index)}
                  >
                    <ArticleContent data={section} />
                  </div>
                );
              case "ComponentArticleArticleVideo":
                return (
                  <div
                    key={index}
                    className={getArticleSectionClassName(index)}
                  >
                    <ArticleVideo data={section} />
                  </div>
                );
              case "ComponentSectionMap":
                return <MapSection key={index} data={section} />;
              default:
                return null;
            }
          })}
        </div>
      )}
      {moreStories && <MoreStories data={moreStories} slug={data.slug} />}
    </>
  );
}
