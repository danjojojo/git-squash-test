import type {
  JobPostingQuery,
  StoryQuery,
  IndustryQuery,
  ServiceQuery,
} from "@/lib/graphql/generated/graphql";

export type DetailPageTypeNames =
  "JobPosting" | "Service" | "Industry" | "Story";

export type DetailPageTemplatesType = {
  JobPosting: React.ComponentType<JobPostingTemplateProps>;
  Story: React.ComponentType<StoryTemplateProps>;
  Industry: React.ComponentType<IndustryTemplateProps>;
  Service: React.ComponentType<ServiceTemplateProps>;
};

export interface DetailPageProps {
  params: Promise<{
    landing: string;
    detail: string;
  }>;
}

export interface DetailPageTemplateProps {
  title: string;
  landing: string;
  detail: string;
}

export interface JobPostingTemplateProps extends DetailPageTemplateProps {
  data: JobPostingQuery["jobPostings"][number];
}

export interface StoryTemplateProps extends DetailPageTemplateProps {
  data: StoryQuery["stories"][number];
}

export interface IndustryTemplateProps extends DetailPageTemplateProps {
  data: IndustryQuery["industries"][number];
}

export interface ServiceTemplateProps extends DetailPageTemplateProps {
  data: ServiceQuery["services"][number];
}

export type GetRouteDetails = Promise<{
  typename: DetailPageTypeNames;
  title: string;
} | null>;

export type GetDetailPage = Promise<
  | JobPostingQuery["jobPostings"][number]
  | StoryQuery["stories"][number]
  | IndustryQuery["industries"][number]
  | ServiceQuery["services"][number]
  | null
>;
