import type {
  ExpertiseFragmentFragment,
  IndustriesListingQuery,
} from "@/lib/graphql/generated/graphql";

export interface ExpertiseSectionProps {
  data: ExpertiseFragmentFragment;
}

export interface ExpertiseProps {
  data: ExpertiseFragmentFragment;
  industries: (Omit<
    NonNullable<IndustriesListingQuery["industries"][number]>,
    "overline"
  > | null)[];
}
