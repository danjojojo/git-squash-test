import { ServiceIndustryHero } from "@/components/client/hero/ServiceIndustryHero";
import { GalleryMarqueeBlock } from "@/components/server/blocks/GalleryMarqueeBlock";
import { ImageTextBlock } from "@/components/server/blocks/ImageTextBlock";
import { AccreditationSection } from "@/components/server/sections/AccreditationSection";
import { BenefitsSection } from "@/components/server/sections/BenefitsSection";
import { BrandsSection } from "@/components/server/sections/BrandsSection";
import { CaseStudiesSection } from "@/components/server/sections/CaseStudiesSection";
import { IndustriesSection } from "@/components/server/sections/IndustriesSection";
import { ProcessSection } from "@/components/server/sections/ProcessSection";
import { RecirculationSection } from "@/components/server/sections/RecirculationSection";
import { ResourcesSection } from "@/components/server/sections/ResourcesSection";
import { SubSolutionsSection } from "@/components/server/sections/SubSolutionsSection";
import type { ServiceTemplateProps } from "@/types/pages/detail.types";

export function ServiceTemplate({
  data,
  title,
  landing,
  detail,
}: ServiceTemplateProps) {
  if (!data) return null;

  return (
    <>
      <ServiceIndustryHero
        overline={data?.overline}
        title={data?.title}
        breadcrumbs={[
          { label: title, href: `/${landing}` },
          { label: data.title },
        ]}
        featuredImage={data?.featuredImage}
        variant="deep-blue"
      />
      {data.content && data.content?.length > 0 && (
        <div className="w-full bg-white">
          {data.content.map((section, index) => {
            switch (section?.__typename) {
              case "ComponentSectionRecirculation":
                return (
                  <RecirculationSection
                    key={index}
                    data={section}
                    exclude={detail}
                  />
                );
              case "ComponentSectionBenefits":
                return (
                  <BenefitsSection
                    key={index}
                    data={section}
                    cardOrientation="portrait"
                  />
                );
              case "ComponentSectionIndustries":
                return <IndustriesSection key={index} data={section} />;
              case "ComponentSectionCaseStudies":
                return <CaseStudiesSection key={index} data={section} />;
              case "ComponentSectionAccreditation":
                return <AccreditationSection key={index} data={section} />;
              case "ComponentSectionProcess":
                return <ProcessSection key={index} data={section} />;
              case "ComponentSectionSubSolutions":
                return <SubSolutionsSection key={index} data={section} />;
              case "ComponentBlockImageText":
                return <ImageTextBlock key={index} data={section} />;
              case "ComponentSectionBrands":
                return <BrandsSection key={index} data={section} />;
              case "ComponentSectionResources":
                return <ResourcesSection key={index} data={section} />;
              case "ComponentBlockGalleryMarquee":
                return <GalleryMarqueeBlock key={index} data={section} />;
              default:
                return null;
            }
          })}
        </div>
      )}
    </>
  );
}
