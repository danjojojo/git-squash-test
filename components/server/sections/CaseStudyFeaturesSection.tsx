import { CaseStudyFeatures } from "@/components/client/section/CaseStudyFeatures";
import type { CaseStudyFeaturesSectionProps } from "@/types/sections/case-study-features.types";

export function CaseStudyFeaturesSection({
  data,
  variant = "left-aligned",
}: CaseStudyFeaturesSectionProps) {
  if (!data) return null;

  return (
    <section className="bg-ac-white w-full">
      <CaseStudyFeatures data={data} variant={variant} />
    </section>
  );
}
