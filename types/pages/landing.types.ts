import type {
  Enum_Page_Template,
  PageQuery,
} from "@/lib/graphql/generated/graphql";

export interface LandingPageProps {
  params: Promise<{
    landing: string;
  }>;
}

export type LandingPageTemplatesType = Partial<
  Record<Enum_Page_Template, React.ComponentType<LandingPageDataProps>>
>;

export interface LandingPageDataProps {
  data: PageQuery["pages"][number];
}
