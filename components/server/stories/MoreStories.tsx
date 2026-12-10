import { getStoriesListing } from "@/services/stories.service";
import { MoreStoriesClient } from "@/components/client/stories/MoreStoriesClient";
import type {
  MoreStoriesProps,
  Stories,
} from "@/types/stories/more-stories.types";

export async function MoreStories({ data, slug }: MoreStoriesProps) {
  if (!data) return null;

  const { openLinkInNewTab, text, cta } = data;
  const pullType = data?.pullType;

  let stories: Stories;

  if (pullType === "Curated") {
    stories = data.stories.filter(Boolean);
  } else {
    const { stories: moreStories } = await getStoriesListing({
      category: null,
      type: null,
      exclude: slug,
      limit: 3,
    });
    stories = moreStories as Stories;
  }

  return (
    <section className="bg-ac-white w-full overflow-hidden">
      <MoreStoriesClient
        text={text}
        cta={cta}
        stories={stories}
        openLinkInNewTab={openLinkInNewTab}
      />
    </section>
  );
}
