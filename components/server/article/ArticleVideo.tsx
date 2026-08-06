import { Video } from "@/components/shared/Video";
import { ArticleVideoProps } from "@/types/article/article-video.types";

export function ArticleVideo({ data }: ArticleVideoProps) {
  if (!data) return null;

  const { video, caption } = data;
  return (
    <section className="mx-auto flex flex-col gap-6 p-4 lg:px-0 lg:py-6">
      {video.url && <Video url={data.video.url} />}
      {caption && (
        <p className="universal-body-l text-charcoal-gray">{caption}</p>
      )}
    </section>
  );
}
