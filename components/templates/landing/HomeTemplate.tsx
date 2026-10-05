import { notFound } from "next/navigation";
import { PrimaryHero } from "@/components/client/hero/PrimaryHero";
import { MapSection } from "@/components/server/sections/MapSection";
import { MoreStories } from "@/components/server/stories/MoreStories";
import { LogosSection } from "@/components/server/sections/LogosSection";
import { ReelsSection } from "@/components/server/sections/ReelsSection";
import { StatisticsBlock } from "@/components/server/blocks/StatisticsBlock";
import { CareersSection } from "@/components/server/sections/CareersSection";
import { ServicesSection } from "@/components/server/sections/ServicesSection";
import { IndustriesSection } from "@/components/server/sections/IndustriesSection";
import { FeaturedStoriesSection } from "@/components/server/sections/FeaturedStoriesSection";
import { CutoutTextLightTrailBlock } from "@/components/client/blocks/CutoutTextLightTrailBlock";
import type { LandingPageDataProps } from "@/types/pages/landing.types";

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
          // case "ComponentSectionServices":
          //   return (
          //     <ServicesSection
          //       key={index}
          //       data={section}
          //       showOverline="questionOverline"
          //       bgVariant="blue"
          //     />
          //   );
          // case "ComponentBlockStatistics":
          //   return (
          //     <StatisticsBlock
          //       key={index}
          //       data={section}
          //       enableLightTrail={true}
          //     />
          //   );
          // case "ComponentBlockCutoutTextLightTrail":
          //   return <CutoutTextLightTrailBlock key={index} data={section} />;
          // case "ComponentSectionFeaturedStories":
          //   return <FeaturedStoriesSection key={index} data={section} />;
          // case "ComponentSectionIndustries":
          //   return <IndustriesSection key={index} data={section} />;
          // case "ComponentStoriesMoreStories":
          //   return <MoreStories key={index} data={section} />;
          // case "ComponentSectionLogos":
          //   return <LogosSection key={index} data={section} />;
          // case "ComponentSectionCareers":
          //   return <CareersSection key={index} data={section} />;
          // case "ComponentSectionReels":
          //   return <ReelsSection key={index} data={section} />;
          case "ComponentSectionMap":
            return <MapSection key={index} data={section} />;
          default:
            return null;
        }
      })}
    </>
  );
}
