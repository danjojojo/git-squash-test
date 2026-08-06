import { isMobile } from "@/lib/ssr.util";
import {
  getStoriesListing,
  getStoriesCategories,
  getStoriesTypes,
} from "@/services/stories.service";
import type { StoriesListingFragmentFragment } from "@/lib/graphql/generated/graphql";
import { FeaturedStory } from "./FeaturedStory";
import { StoriesListingClient } from "@/components/client/stories/StoriesListingClient";

type Props = {
  data: StoriesListingFragmentFragment;
};

export async function StoriesListing({ data }: Props) {
  const featuredStorySlug = data.featuredStory?.story?.slug ?? null;
  const openLinkInNewTab = data.openLinkInNewTab ?? false;

  const [stories, categories, types, mobile] = await Promise.all([
    getStoriesListing(null, null, featuredStorySlug),
    getStoriesCategories(),
    getStoriesTypes(),
    isMobile(),
  ]);

  const categoryOptions = (categories ?? []).filter(Boolean).map((c) => ({
    value: c!.name.toLowerCase(),
    label: c!.name,
  }));

  const typesOptions = (types ?? []).filter(Boolean).map((c) => ({
    value: c!.name.toLowerCase(),
    label: c!.name,
  }));

  return (
    <section className="bg-ac-white">
      <div className="relative mx-auto flex max-w-[1440px] flex-col gap-10 px-4 py-10 lg:gap-16 lg:px-10 lg:py-20">
        <FeaturedStory data={data.featuredStory} />
        <StoriesListingClient
          initialStories={stories}
          featuredStorySlug={featuredStorySlug}
          categoryOptions={categoryOptions}
          typesOptions={typesOptions}
          openLinkInNewTab={openLinkInNewTab}
          isMobile={mobile}
        />
      </div>
    </section>
  );
}
