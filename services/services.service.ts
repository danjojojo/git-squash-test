import { cache } from "react";
import { graphql } from "@/lib/graphql/client";
import { SERVICE_QUERY, SERVICES_LISTING_QUERY } from "@/lib/graphql/queries/servicesQuery";
import { ServicesListingQuery, ServiceQuery } from "@/lib/graphql/generated/graphql";

export const getServicesListing = cache(
  async (limit?: number | null, exclude?: string | null) => {
    const data = await graphql.fetch<ServicesListingQuery>({
      query: SERVICES_LISTING_QUERY,
      variables: { limit: limit ?? undefined, exclude: exclude ?? undefined },
      next: {
        revalidate: 3600,
        tags: ["services"],
      },
    });
    return data.services;
  }
);

export const getServiceBySlug = cache(async (slug: string) => {
  const data = await graphql.fetch<ServiceQuery>({
    query: SERVICE_QUERY,
    variables: { slug },
    next: {
      revalidate: 3600,
      tags: ["industries"],
    },
  });
  return data.services[0];
});
