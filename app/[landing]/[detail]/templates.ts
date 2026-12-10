import { JobPostingTemplate } from "@/components/templates/detail/JobPostingTemplate";
import { StoryTemplate } from "@/components/templates/detail/StoryTemplate";
import { IndustryTemplate } from "@/components/templates/detail/IndustryTemplate";
import { DetailPageTemplatesType } from "@/types/pages/detail.types";
import { ServiceTemplate } from "@/components/templates/detail/ServiceTemplate";

export const DetailPageTemplates: DetailPageTemplatesType = {
  JobPosting: JobPostingTemplate,
  Story: StoryTemplate,
  Industry: IndustryTemplate,
  Service: ServiceTemplate,
};
