import type { SocialsQuery } from "@/lib/graphql/generated/graphql";

export type SocialsData = NonNullable<SocialsQuery["social"]>;

export interface SocialLinksProps {
  socials: SocialsData;
}
