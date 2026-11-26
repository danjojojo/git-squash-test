import {
  CtaFragmentFragment,
  MediaFragmentFragment,
} from "@/lib/graphql/generated/graphql";
import { BreadcrumbItem } from "../shared/breadcrumbs.types";

export interface SecondaryHeroProps {
  overline?: string | null;
  title?: string;
  subtitle?: string | null;
  breadcrumbs?: BreadcrumbItem[];
  cta?: CtaFragmentFragment | null;
  featuredImage?: MediaFragmentFragment;
  variant?: "blue" | "deep-blue" | "dark-blue";
}

export interface JobPostingHeroProps extends SecondaryHeroProps {
  company?: string | null;
  scrollToCta?: {
    label: string;
    sectionId: string;
  };
}
