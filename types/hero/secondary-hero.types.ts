import {
  CtaFragmentFragment,
  MediaFragmentFragment,
} from "@/lib/graphql/generated/graphql";
import { BreadcrumbItem } from "../shared/breadcrumbs.types";

export type SecondaryHeroProps = {
  overline?: string | null;
  title?: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  cta?: CtaFragmentFragment | null;
  featuredImage?: MediaFragmentFragment;
  variant?: "blue" | "deep-blue" | "dark-blue";
};
