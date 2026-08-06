import type { SiteSettingsQuery } from "@/lib/graphql/generated/graphql";

export type SiteSettings = SiteSettingsQuery["siteSetting"];
