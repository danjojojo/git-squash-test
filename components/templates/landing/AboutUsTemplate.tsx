import { notFound } from "next/navigation";
import { MapSection } from "@/components/server/sections/MapSection";
import { SecondaryHero } from "@/components/client/hero/SecondaryHero";
import { LogosSection } from "@/components/server/sections/LogosSection";
import { CareersSection } from "@/components/server/sections/CareersSection";
import { OfficersSection } from "@/components/server/sections/OfficersSection";
import { BenefitsSection } from "@/components/server/sections/BenefitsSection";
import { CredentialsSection } from "@/components/server/sections/CredentialsSection";
import { FixedImageTextBlock } from "@/components/server/blocks/FixedImageTextBlock";
import type { LandingPageDataProps } from "@/types/pages/landing.types";

export function AboutUsTemplate({ data }: LandingPageDataProps) {
  if (!data || !data.aboutUsContent || data.aboutUsContent?.length === 0)
    return notFound();

  const header = data.aboutUsContent.find(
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
      {data.aboutUsContent.map((section, index) => {
        switch (section?.__typename) {
          case "ComponentSectionCredentials":
            return <CredentialsSection key={index} data={section} />;
          case "ComponentBlockFixedImageText":
            return <FixedImageTextBlock key={index} data={section} />;
          case "ComponentSectionBenefits":
            return <BenefitsSection key={index} data={section} />;
          case "ComponentSectionLogos":
            return <LogosSection key={index} data={section} />;
          case "ComponentSectionOfficers":
            return <OfficersSection key={index} data={section} />;
          case "ComponentSectionCareers":
            return <CareersSection key={index} data={section} />;
          case "ComponentSectionMap":
            return <MapSection key={index} data={section} />;
          default:
            return null;
        }
      })}
    </>
  );
}
