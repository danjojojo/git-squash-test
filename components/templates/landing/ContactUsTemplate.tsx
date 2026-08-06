import { SecondaryHero } from "@/components/client/hero/SecondaryHero";
import { OfficesSection } from "@/components/server/sections/OfficesSection";
import { ContactSection } from "@/components/server/sections/ContactSection";
import { RedirectionSection } from "@/components/server/sections/RedirectionSection";
import { LandingPageDataProps } from "@/types/pages/landing.types";
import { notFound } from "next/navigation";

export function ContactUsTemplate({ data }: LandingPageDataProps) {
  if (!data || !data.contactUsContent || data.contactUsContent?.length === 0)
    return notFound();

  const header = data.contactUsContent.find(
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
      {data.contactUsContent.map((section, index) => {
        switch (section?.__typename) {
          case "ComponentSectionContactUs":
            return <ContactSection key={index} data={section} />;
          case "ComponentSectionOffices":
            return <OfficesSection key={index} data={section} />;
          case "ComponentSectionRedirection":
            return <RedirectionSection key={index} data={section} />;
          default:
            return null;
        }
      })}
    </>
  );
}
