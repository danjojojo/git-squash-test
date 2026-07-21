import type {
  PageQuery,
  SiteSettingsQuery,
} from "@/lib/graphql/generated/graphql";

export type SiteSettings = SiteSettingsQuery["siteSetting"];

export interface LandingPageProps {
  params: Promise<{
    landing: string;
  }>;
}

export interface LandingPageDataProps {
  data: PageQuery["pages"][number];
}
