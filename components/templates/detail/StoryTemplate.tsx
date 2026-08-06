import { StoryHero } from "@/components/client/hero/StoryHero";
import { ArticleContent } from "@/components/server/article/ArticleContent";
import { ArticleQuote } from "@/components/server/article/ArticleQuote";
import { ArticleTitleParagraphImage } from "@/components/server/article/ArticleTitleParagraphImage";
import { ArticleVideo } from "@/components/server/article/ArticleVideo";
import { MoreStories } from "@/components/server/stories/MoreStories";
import type { StoryTemplateProps } from "@/types/pages/detail.types";

export function StoryTemplate({ data, title, landing }: StoryTemplateProps) {
  if (!data) return null;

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
                case "ComponentStoriesMoreStories":
                  return (
                    <MoreStories key={index} data={section} slug={data.slug} />
                  );
                default:
                  return null;
              }
            })}
          </div>
        </div>
      )}
    </>
  );
}
