import { notFound } from "next/navigation";
import { MapSection } from "@/components/server/sections/MapSection";
import { SecondaryHero } from "@/components/client/hero/SecondaryHero";
import { ImageTextBlock } from "@/components/server/blocks/ImageTextBlock";
import { VideosSection } from "@/components/server/sections/VideosSection";
import { StatisticsBlock } from "@/components/server/blocks/StatisticsBlock";
import { ServicesSection } from "@/components/server/sections/ServicesSection";
import { BenefitsSection } from "@/components/server/sections/BenefitsSection";
import { ResourcesSection } from "@/components/server/sections/ResourcesSection";
import { RedirectionSection } from "@/components/server/sections/RedirectionSection";
import type { LandingPageDataProps } from "@/types/pages/landing.types";

export function ServicesTemplate({ data }: LandingPageDataProps) {
  if (!data || !data.servicesContent || data.servicesContent?.length === 0)
    return notFound();

  const header = data.servicesContent.find(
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
      {data.servicesContent.map((section, index) => {
        switch (section?.__typename) {
          case "ComponentBlockImageText":
            return <ImageTextBlock key={index} data={section} />;
          case "ComponentSectionRedirection":
            return <RedirectionSection key={index} data={section} />;
          case "ComponentBlockStatistics":
            return <StatisticsBlock key={index} data={section} />;
          case "ComponentSectionServices":
            return (
              <ServicesSection
                key={index}
                data={section}
                showOverline="questionOverline"
              />
            );
          case "ComponentSectionVideos":
            return <VideosSection key={index} data={section} />;
          case "ComponentSectionResources":
            return <ResourcesSection key={index} data={section} />;
          case "ComponentSectionMap":
            return <MapSection key={index} data={section} />;
          case "ComponentSectionBenefits":
            return <BenefitsSection key={index} data={section} />;
          default:
            return null;
        }
      })}
    </>
  );
}
