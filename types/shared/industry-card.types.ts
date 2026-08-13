import { IndustriesListingQuery } from "@/lib/graphql/generated/graphql";

export interface Industry {
  data: IndustriesListingQuery["industries"][number];
  className?: string;
}
