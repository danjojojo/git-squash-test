import type {
  RecirculationFragmentFragment,
  ServicesListingQuery,
  IndustriesListingQuery,
} from "@/lib/graphql/generated/graphql";

export interface RecirculationSectionProps {
  data: RecirculationFragmentFragment;
  content?: ServicesListingQuery["services"] &
    IndustriesListingQuery["industries"];
  exclude?: string;
}

export interface RecirculationProps {
  type: RecirculationFragmentFragment["content"];
  data: RecirculationSectionProps["content"];
}
