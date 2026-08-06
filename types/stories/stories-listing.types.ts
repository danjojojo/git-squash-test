import { StoriesListingQuery } from "@/lib/graphql/generated/graphql";

export type Story = NonNullable<StoriesListingQuery["stories"][number]>;
