import { cache } from "react";
import { graphql } from "@/lib/graphql/client";
import {
  INDUSTRIES_LISTING_QUERY,
  INDUSTRY_QUERY,
} from "@/lib/graphql/queries/industriesQuery";
import {
  IndustriesListingQuery,
  IndustryQuery,
} from "@/lib/graphql/generated/graphql";

export const getIndustriesListing = cache(
  async (limit?: number | null, exclude?: string | null) => {
    const data = await graphql.fetch<IndustriesListingQuery>({
      query: INDUSTRIES_LISTING_QUERY,
      variables: { limit: limit ?? undefined, exclude: exclude ?? undefined },
      next: {
        revalidate: 3600,
        tags: ["industries"],
      },
    });
    return data.industries;
  }
);

export const getIndustryBySlug = cache(async (slug: string) => {
  const data = await graphql.fetch<IndustryQuery>({
    query: INDUSTRY_QUERY,
    variables: { slug },
    next: {
      revalidate: 3600,
      tags: ["industries"],
    },
  });
  return data.industries[0];
});
