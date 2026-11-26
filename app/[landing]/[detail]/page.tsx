import { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailPageTemplates } from "./templates";
import {
  buildDetailDescription,
  buildDetailImage,
  buildMetadata,
} from "@/lib/metadata.util";
import { getRouteDetails, getDetailPage } from "@/services/detail-page.service";
import type {
  DetailPageProps,
  DetailPageTemplateProps,
} from "@/types/pages/detail.types";

export async function generateMetadata({
  params,
}: DetailPageProps): Promise<Metadata> {
  const { landing, detail } = await params;
  const routeDetails = await getRouteDetails(landing);
  if (!routeDetails)
    return buildMetadata({
      seo: undefined,
      path: [landing, detail],
      fallback: {
        title: "Article Not Found | AC Logistics",
        description: "No available description.",
      },
    });

  const { typename, title } = routeDetails;
  const data = await getDetailPage(typename, detail);
  const description = buildDetailDescription(data);
  const imageUrl = buildDetailImage(data);

  return buildMetadata({
    seo: data?.seoFields,
    path: [landing, detail],
    fallback: {
      title: data?.title ?? title,
      description: description ?? undefined,
      imageUrl: imageUrl ?? undefined,
    },
  });
}

export default async function DetailPage({ params }: DetailPageProps) {
  const { landing, detail } = await params;

  const routeDetails = await getRouteDetails(landing);
  if (!routeDetails) return notFound();

  const { typename, title } = routeDetails;
  const data = await getDetailPage(typename, detail);
  if (!data) return notFound();

  const Template = DetailPageTemplates[typename] as React.ComponentType<
    DetailPageTemplateProps & { data: typeof data }
  >;

  return (
    <div className="flex flex-1 flex-col">
      <Template data={data} title={title} landing={landing} detail={detail} />
    </div>
  );
}
