import { notFound } from "next/navigation";
import {
  DetailPageProps,
  DetailPageTypeNames,
} from "@/types/pages/detail.types";
import { DetailPageTemplates } from "./templates";
import { getSiteSettings } from "@/services/layout.service";
import { getJobPostingBySlug } from "@/services/careers.service";
import { getStoryBySlug } from "@/services/stories.service";
import { getIndustryBySlug } from "@/services/industries.service";
import { Metadata } from "next";
import { getServiceBySlug } from "@/services/services.service";

async function getRouteDetails(landing: string) {
  const siteSettings = await getSiteSettings();
  if (!siteSettings) return null;

  const { servicesRoute, industriesRoute, jobPostingsRoute, storiesRoute } =
    siteSettings;

  switch (landing) {
    case jobPostingsRoute?.slug:
      return {
        typename: "JobPosting" as DetailPageTypeNames,
        title: jobPostingsRoute?.title || "Careers",
      };
    case servicesRoute?.slug:
      return {
        typename: "Service" as DetailPageTypeNames,
        title: servicesRoute?.title || "Services",
      };
    case industriesRoute?.slug:
      return {
        typename: "Industry" as DetailPageTypeNames,
        title: industriesRoute?.title || "Industries",
      };
    case storiesRoute?.slug:
      return {
        typename: "Story" as DetailPageTypeNames,
        title: storiesRoute?.title || "Stories",
      };
    default:
      return null;
  }
}

async function getDetailPage(typeName: DetailPageTypeNames, detail: string) {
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

export async function generateMetadata({
  params,
}: DetailPageProps): Promise<Metadata> {
  const { landing, detail } = await params;
  const routeDetails = await getRouteDetails(landing);
  if (!routeDetails)
    return {
      title: "AC Logistics",
    };

  const { typename, title } = routeDetails;
  const data = await getDetailPage(typename, detail);

  return {
    title: `${data?.title} | ${title}`,
  };
}

export default async function DetailPage({ params }: DetailPageProps) {
  const { landing, detail } = await params;

  const routeDetails = await getRouteDetails(landing);
  if (!routeDetails) return notFound();

  const { typename, title } = routeDetails;
  const data = await getDetailPage(typename, detail);
  if (!data) return notFound();

  const Template = DetailPageTemplates[typename];
  if (!Template) return notFound();

  return (
    <div className="flex flex-1 flex-col">
      <Template data={data} title={title} landing={landing} detail={detail} />
    </div>
  );
}
