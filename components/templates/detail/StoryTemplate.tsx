import { StoryHero } from "@/components/client/hero/StoryHero";
import { MoreStories } from "@/components/server/stories/MoreStories";
import { ArticleQuote } from "@/components/server/article/ArticleQuote";
import { ArticleVideo } from "@/components/server/article/ArticleVideo";
import { ArticleContent } from "@/components/server/article/ArticleContent";
import { ArticleTitleParagraphImage } from "@/components/server/article/ArticleTitleParagraphImage";
import type { StoryTemplateProps } from "@/types/pages/detail.types";

export function StoryTemplate({ data, title, landing }: StoryTemplateProps) {
  if (!data) return null;

  const moreStories = data.content?.find(
    (section) => section?.__typename === "ComponentStoriesMoreStories"
  );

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
      {data.content && data.content?.length > 0 && (
        <div className="w-full bg-white">
          <div className="py-10 lg:py-16">
            {data.content.map((section, index) => {
              switch (section?.__typename) {
                case "ComponentArticleArticleTitleParagraphImage":
                  return (
                    <div key={index} className="mx-auto max-w-[900px]">
                      <ArticleTitleParagraphImage data={section} />
                    </div>
                  );
                case "ComponentArticleArticleQuote":
                  return (
                    <div key={index} className="mx-auto max-w-[900px]">
                      <ArticleQuote data={section} />
                    </div>
                  );
                case "ComponentArticleArticleContent":
                  return (
                    <div key={index} className="mx-auto max-w-[900px]">
                      <ArticleContent data={section} />
                    </div>
                  );
                case "ComponentArticleArticleVideo":
                  return (
                    <div key={index} className="mx-auto max-w-[900px]">
                      <ArticleVideo data={section} />
                    </div>
                  );
                default:
                  return null;
              }
            })}
          </div>
        </div>
      )}
      {moreStories && <MoreStories data={moreStories} slug={data.slug} />}
    </>
  );
}
