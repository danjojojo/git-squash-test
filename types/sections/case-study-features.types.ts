import { CaseStudyFeaturesFragmentFragment } from "@/lib/graphql/generated/graphql";

export interface CaseStudyFeaturesSectionProps {
  data: CaseStudyFeaturesFragmentFragment;
  variant?: "left-aligned" | "centered";
}

export interface CaseStudyFeaturesProps {
  data: CaseStudyFeaturesFragmentFragment;
  variant?: "left-aligned" | "centered";
}
