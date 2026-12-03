import "@/styles/ckeditor.css";
import { sanitizeCkeditorHtml } from "@/lib/sanitize.util";
import type { ArticleContentProps } from "@/types/article/article-content.types";

export function ArticleContent({ data }: ArticleContentProps) {
  if (!data || !data.content) return null;
  const { content } = data;
  
  return (
    <section className="relative px-4 lg:px-0">
      <div
        className="ckeditor-content stories-content text-charcoal-gray"
        dangerouslySetInnerHTML={{
          __html: sanitizeCkeditorHtml(content),
        }}
      ></div>
    </section>
  );
}
