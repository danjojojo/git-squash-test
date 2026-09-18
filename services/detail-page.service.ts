import { getSiteSettings } from "@/services/global.service";
import { getStoryBySlug } from "@/services/stories.service";
import { getServiceBySlug } from "@/services/services.service";
import { getJobPostingBySlug } from "@/services/careers.service";
import { getIndustryBySlug } from "@/services/industries.service";
import type {
  DetailPageTypeNames,
  GetDetailPage,
  GetRouteDetails,
} from "@/types/pages/detail.types";

export async function getRouteDetails(landing: string): GetRouteDetails {
  const siteSettings = await getSiteSettings();
  if (!siteSettings) return null;

  const { servicesRoute, industriesRoute, jobPostingsRoute, storiesRoute } =
    siteSettings;

  switch (landing) {
    case jobPostingsRoute?.slug:
      return {
        typename: "JobPosting",
        title: jobPostingsRoute?.title || "Careers",
      };
    case servicesRoute?.slug:
      return {
        typename: "Service",
        title: servicesRoute?.title || "Services",
      };
    case industriesRoute?.slug:
      return {
        typename: "Industry",
        title: industriesRoute?.title || "Industries",
      };
    case storiesRoute?.slug:
      return {
        typename: "Story",
        title: storiesRoute?.title || "Stories",
      };
    default:
      return null;
  }
}

export async function getDetailPage(
  typeName: DetailPageTypeNames,
  detail: string
): GetDetailPage {
  switch (typeName) {
    case "JobPosting":
      return await getJobPostingBySlug(detail);
    case "Story":
      return await getStoryBySlug(detail);
    case "Industry":
      return await getIndustryBySlug(detail);
    case "Service":
      return await getServiceBySlug(detail);
    default:
      return null;
  }
}
