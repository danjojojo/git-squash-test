import type { FeaturedStoriesProps } from "@/types/sections/featured-stories.types";
import { FeaturedStories } from "@/components/client/section/FeaturedStories";

export async function FeaturedStoriesSection({ data }: FeaturedStoriesProps) {
  if (!data || !data.stories || data.stories.length === 0) return null;

  return (
    <section className="bg-ayala-blue w-full">
      <FeaturedStories data={data} />
    </section>
  );
}
