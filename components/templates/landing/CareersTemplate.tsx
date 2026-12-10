import { notFound } from "next/navigation";
import { SecondaryHero } from "@/components/client/hero/SecondaryHero";
import { ImageTextBlock } from "@/components/server/blocks/ImageTextBlock";
import { VideosSection } from "@/components/server/sections/VideosSection";
import { ImageSlidesSection } from "@/components/server/sections/ImageSlidesSection";
import { JobListingSection } from "@/components/server/careers/JobListingSection";
import { ImageTextItemsBlock } from "@/components/server/blocks/ImageTextItemsBlock";
import { RedirectionSection } from "@/components/server/sections/RedirectionSection";
import { TestimonialCarouselSection } from "@/components/server/sections/TestimonialCarouselSection";
import type { LandingPageDataProps } from "@/types/pages/landing.types";

export function CareersTemplate({ data }: LandingPageDataProps) {
  if (!data || !data.careersContent || data.careersContent?.length === 0)
    return notFound();

  const header = data.careersContent.find(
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
      {data.careersContent.map((section, index) => {
        switch (section?.__typename) {
          case "ComponentBlockImageTextItems":
            return <ImageTextItemsBlock key={index} data={section} />;
          case "ComponentSectionTestimonialCarousel":
            return <TestimonialCarouselSection key={index} data={section} />;
          case "ComponentBlockImageText":
            return <ImageTextBlock key={index} data={section} />;
          case "ComponentCareersJobListing":
            return <JobListingSection key={index} data={section} />;
          case "ComponentSectionVideos":
            return <VideosSection key={index} data={section} />;
          case "ComponentSectionImageSlides":
            return <ImageSlidesSection key={index} data={section} />;
          case "ComponentSectionRedirection":
            return <RedirectionSection key={index} data={section} />;
          default:
            return null;
        }
      })}
    </>
  );
}
