import type {
  RecirculationFragmentFragment,
  ServicesListingQuery,
  IndustriesListingQuery,
} from "@/lib/graphql/generated/graphql";

export type IndustryItem = NonNullable<
  IndustriesListingQuery["industries"][number]
>;
export type ServiceItem = NonNullable<ServicesListingQuery["services"][number]>;

export interface RecirculationSectionProps {
  data: RecirculationFragmentFragment;
  content?: (IndustryItem | ServiceItem | null)[];
  exclude?: string;
}

export interface RecirculationProps {
  type: RecirculationFragmentFragment["content"];
  data: RecirculationFragmentFragment;
  recirculation: RecirculationSectionProps["content"];
}
