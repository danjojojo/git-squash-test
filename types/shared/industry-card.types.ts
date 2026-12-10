import { IndustriesListingQuery } from "@/lib/graphql/generated/graphql";

export interface Industry {
  data: Partial<IndustriesListingQuery["industries"][number]>;
  className?: string;
  variant?: "expertise" | "industries";
}
