import {
  getStoriesListing,
  getStoriesCategories,
  getStoriesTypes,
} from "@/services/stories.service";
import { isMobile } from "@/lib/ssr.util";
import {
  LISTING_MOBILE_LIMIT,
  LISTING_DESKTOP_LIMIT,
} from "@/lib/constants/stories.constants";
import { View } from "@/components/layout/View";
import { FeaturedStory } from "../../client/stories/FeaturedStory";
import { StoriesListingClient } from "@/components/client/stories/StoriesListingClient";
import type { StoriesListingServerProps } from "@/types/stories/stories-listing.types";

export async function StoriesListing({ data }: StoriesListingServerProps) {
  const featuredStorySlug = data.featuredStory?.story?.slug ?? null;
  const openLinkInNewTab = data.openLinkInNewTab ?? false;

  const mobile = await isMobile();

  const [initialPage, categories, types] = await Promise.all([
    getStoriesListing({
      category: null,
      type: null,
      exclude: featuredStorySlug,
      limit: mobile ? LISTING_MOBILE_LIMIT : LISTING_DESKTOP_LIMIT,
    }),
    getStoriesCategories(),
    getStoriesTypes(),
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
      <View className="relative mx-auto flex flex-col gap-10 px-4 py-10 lg:gap-16 lg:px-10 lg:py-20">
        <FeaturedStory data={data.featuredStory} />
        <StoriesListingClient
          initialPage={initialPage}
          featuredStorySlug={featuredStorySlug}
          categoryOptions={categoryOptions}
          typesOptions={typesOptions}
          openLinkInNewTab={openLinkInNewTab}
          isMobile={mobile}
        />
      </View>
    </section>
  );
}
