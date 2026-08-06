import { MoreStoriesProps, Stories } from "@/types/stories/more-stories.types";
import { Overline } from "@/components/shared/Overline";
import { CTA } from "@/components/shared/CTA";
import { StoryCard } from "@/components/client/stories/StoriesListingClient";
import { getSiteSettings } from "@/services/layout.service";
import { getStoriesListing } from "@/services/stories.service";

export async function MoreStories({ data, slug }: MoreStoriesProps) {
  if (!data) return null;

  const { openLinkInNewTab } = data;
  const siteSettings = await getSiteSettings();
  const storiesRoute = siteSettings?.storiesRoute?.slug;
  const pullType = data?.pullType;

  let stories: Stories;

  if (pullType === "Curated") {
    stories = data.stories.filter(Boolean);
  } else {
    stories = (await getStoriesListing(null, null, slug, 3)) as Stories;
  }

  return (
    <section className="bg-ac-white w-full">
      <div className="mx-auto flex w-full !max-w-[1440px] flex-col items-center justify-center gap-16 px-4 py-10 lg:px-10 lg:py-20">
        <div className="flex flex-col items-center justify-center gap-6">
          <Overline text="Stories" variant="dark" />
          <h1 className="text-deep-blue lg:desktop-heading-m mobile-heading-m">
            Insights & Updates
          </h1>
          <CTA
            as="link"
            type="Page"
            href={`/${storiesRoute}`}
            label="View All Stories"
            variant="primary"
            className="w-fit"
          />
        </div>
        <div className="flex w-full flex-col gap-5 lg:flex-row">
          {stories &&
            stories.map((story, index) => {
              if (!story) return null;
              return (
                <div className="w-full lg:w-[33.33%]" key={index}>
                  <StoryCard
                    key={story?.slug}
                    story={story}
                    href={`/${storiesRoute}/${story.slug}`}
                    openLinkInNewTab={openLinkInNewTab}
                  />
                </div>
              );
            })}
        </div>
      </div>
    </section>
  );
}
