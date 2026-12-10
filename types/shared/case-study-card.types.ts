import { CaseStudyFeaturesFragmentFragment } from "@/lib/graphql/generated/graphql";

export interface CaseStudy {
  data: CaseStudyFeaturesFragmentFragment["stories"][number];
}
