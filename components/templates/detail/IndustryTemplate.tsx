import { ImageTextBlock } from "@/components/server/blocks/ImageTextBlock";
import { BrandsSection } from "@/components/server/sections/BrandsSection";
import { StatisticsBlock } from "@/components/server/blocks/StatisticsBlock";
import { ServicesSection } from "@/components/server/sections/ServicesSection";
import { BenefitsSection } from "@/components/server/sections/BenefitsSection";
import { ResourcesSection } from "@/components/server/sections/ResourcesSection";
import { ServiceIndustryHero } from "@/components/client/hero/ServiceIndustryHero";
import { RecirculationSection } from "@/components/server/sections/RecirculationSection";
import { CaseStudyFeaturesSection } from "@/components/server/sections/CaseStudyFeaturesSection";
import { TestimonialCarouselSection } from "@/components/server/sections/TestimonialCarouselSection";
import type { IndustryTemplateProps } from "@/types/pages/detail.types";

export function IndustryTemplate({
  data,
  title,
  landing,
  detail,
}: IndustryTemplateProps) {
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
              case "ComponentBlockStatistics":
                return (
                  <StatisticsBlock
                    key={index}
                    data={section}
                    variant="deep-blue"
                  />
                );
              case "ComponentSectionCaseStudyFeatures":
                return (
                  <CaseStudyFeaturesSection
                    key={index}
                    data={section}
                    variant="centered"
                  />
                );
              case "ComponentSectionRecirculation":
                return (
                  <RecirculationSection
                    key={index}
                    data={section}
                    exclude={detail}
                  />
                );
              case "ComponentSectionTestimonialCarousel":
                return (
                  <TestimonialCarouselSection key={index} data={section} />
                );
              case "ComponentBlockImageText":
                return <ImageTextBlock key={index} data={section} />;
              case "ComponentSectionBrands":
                return <BrandsSection key={index} data={section} />;
              case "ComponentSectionServices":
                return <ServicesSection key={index} data={section} />;
              case "ComponentSectionResources":
                return <ResourcesSection key={index} data={section} />;
              case "ComponentSectionBenefits":
                return <BenefitsSection key={index} data={section} />;
              default:
                return null;
            }
          })}
        </div>
      )}
    </>
  );
}
