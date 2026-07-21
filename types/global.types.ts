import { PageQuery } from "@/lib/graphql/generated/graphql";

export type BreadcrumbItem = {
  label?: string;
  href?: string;
};

export interface BreadcrumbsProps {
  breadcrumbs: BreadcrumbItem[];
}

export interface LandingPageProps {
  params: Promise<{
    landing: string;
  }>;
}

export interface LandingPageDataProps {
  data: PageQuery["pages"][number];
}
