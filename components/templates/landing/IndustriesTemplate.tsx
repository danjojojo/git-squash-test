import { notFound } from "next/navigation";
import { SecondaryHero } from "@/components/client/hero/SecondaryHero";
import { ImageTextBlock } from "@/components/server/blocks/ImageTextBlock";
import { ExpertiseSection } from "@/components/server/sections/ExpertiseSection";
import { ResourcesSection } from "@/components/server/sections/ResourcesSection";
import { RedirectionSection } from "@/components/server/sections/RedirectionSection";
import { CaseStudyFeaturesSection } from "@/components/server/sections/CaseStudyFeaturesSection";
import type { LandingPageDataProps } from "@/types/pages/landing.types";

export function IndustriesTemplate({ data }: LandingPageDataProps) {
  if (!data || !data.industriesContent || data.industriesContent?.length === 0)
    return notFound();

  const header = data.industriesContent.find(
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
          variant="deep-blue"
        />
      )}
      {data.industriesContent.map((section, index) => {
        switch (section?.__typename) {
          case "ComponentBlockImageText":
            return <ImageTextBlock key={index} data={section} />;
          case "ComponentSectionRedirection":
            return <RedirectionSection key={index} data={section} />;
          case "ComponentSectionExpertise":
            return <ExpertiseSection key={index} data={section} />;
          case "ComponentSectionCaseStudyFeatures":
            return <CaseStudyFeaturesSection key={index} data={section} />;
          case "ComponentSectionResources":
            return <ResourcesSection key={index} data={section} />;
          default:
            return null;
        }
      })}
    </>
  );
}
