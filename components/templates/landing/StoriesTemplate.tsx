import { notFound } from "next/navigation";
import { MapSection } from "@/components/server/sections/MapSection";
import { SecondaryHero } from "@/components/client/hero/SecondaryHero";
import { VideosSection } from "@/components/server/sections/VideosSection";
import { StoriesListing } from "@/components/server/stories/StoriesListing";
import type { LandingPageDataProps } from "@/types/pages/landing.types";

export function StoriesTemplate({ data }: LandingPageDataProps) {
  if (!data || !data.storiesContent || data.storiesContent?.length === 0)
    return notFound();

  const header = data.storiesContent.find(
    (section) => section?.__typename === "ComponentHeroSecondaryHero"
  );

  return (
    <>
      {header && (
        <SecondaryHero
          overline={header?.text?.overline}
          title={header?.text?.title}
          subtitle={header?.text?.subtitle}
          breadcrumbs={[{ label: data.title }]}
        />
      )}
      {data.storiesContent.map((section, index) => {
        switch (section?.__typename) {
          case "ComponentSectionVideos":
            return <VideosSection key={index} data={section} />;
          case "ComponentStoriesStoriesListing":
            return <StoriesListing key={index} data={section} />;
          case "ComponentSectionMap":
            return <MapSection key={index} data={section} />;
          default:
            return null;
        }
      })}
    </>
  );
}
