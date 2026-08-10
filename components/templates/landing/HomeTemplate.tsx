import { CareersSection } from "@/components/server/sections/CareersSection";
import { LandingPageDataProps } from "@/types/pages/landing.types";
import { LogosSection } from "@/components/server/sections/LogosSection";
import { notFound } from "next/navigation";
import { PrimaryHero } from "@/components/client/hero/PrimaryHero";
import { StatisticsBlock } from "@/components/server/blocks/StatisticsBlock";
import { ServicesSection } from "@/components/server/sections/ServicesSection";
import { MoreStories } from "@/components/server/stories/MoreStories";
import { IndustriesSection } from "@/components/server/sections/IndustriesSection";
import { FeaturedStoriesSection } from "@/components/server/sections/FeaturedStoriesSection";
import { CutoutTextLightTrailBlock } from "@/components/server/blocks/CutoutTextLightTrailBlock";
import { ReelsSection } from "@/components/server/sections/ReelsSection";
import { MapSection } from "@/components/server/sections/MapSection";

export function HomeTemplate({ data }: LandingPageDataProps) {
  if (!data || !data.homeContent || data.homeContent?.length === 0)
    return notFound();

  const header = data.homeContent.find(
    (section) => section?.__typename === "ComponentHeroPrimaryHero"
  );

  return (
    <>
      {header && <PrimaryHero data={header} />}
      {data.homeContent.map((section, index) => {
        switch (section?.__typename) {
          case "ComponentSectionServices":
            return (
              <ServicesSection
                key={index}
                data={section}
                showOverline="questionOverline"
                bgVariant="blue"
              />
            );
          case "ComponentBlockCutoutTextLightTrail":
            return <CutoutTextLightTrailBlock key={index} data={section} />;
          case "ComponentSectionFeaturedStories":
            return <FeaturedStoriesSection key={index} data={section} />;
          case "ComponentBlockStatistics":
            return <StatisticsBlock key={index} data={section} />;
          case "ComponentSectionIndustries":
            return <IndustriesSection key={index} data={section} />;
          case "ComponentStoriesMoreStories":
            return <MoreStories key={index} data={section} />;
          case "ComponentSectionLogos":
            return <LogosSection key={index} data={section} />;
          case "ComponentSectionCareers":
            return <CareersSection key={index} data={section} />;
          case "ComponentSectionReels":
            return <ReelsSection key={index} data={section} />;
          case "ComponentSectionMap":
            return <MapSection key={index} data={section} />;
          default:
            return null;
        }
      })}
    </>
  );
}
