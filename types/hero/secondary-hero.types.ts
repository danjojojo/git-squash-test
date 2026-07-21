import { CtaFragmentFragment } from "@/lib/graphql/generated/graphql";
import { BreadcrumbItem } from "../shared/breadcrumbs.types";

export type SecondaryHeroProps = {
  overline?: string;
  title?: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  cta?: CtaFragmentFragment | null;
};
