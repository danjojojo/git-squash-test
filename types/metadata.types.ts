import type { Metadata as NextMetadata } from "next";
import type { SeoFragmentFragment } from "@/lib/graphql/generated/graphql";

export type Metadata = NextMetadata;
export type OpenGraph = NonNullable<Metadata["openGraph"]>;

export interface BuildMetadata {
  seo?: SeoFragmentFragment | undefined | null;
  path?: string[];
  fallback?: {
    title?: string;
    description?: string;
    imageUrl?: string;
  };
}
