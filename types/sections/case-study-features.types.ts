import { CaseStudyFeaturesFragmentFragment } from "@/lib/graphql/generated/graphql";

export interface CaseStudyProps {
  data: CaseStudyFeaturesFragmentFragment;
  variant?: "left-aligned" | "centered";
}
