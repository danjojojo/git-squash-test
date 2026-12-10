import { Metadata } from "next";
import {
  getLandingPage,
  getLandingPages,
} from "@/services/landing-page.service";
import { notFound } from "next/navigation";
import { LandingTemplates } from "./templates";
import { buildMetadata } from "@/lib/metadata.util";
import type { LandingPageProps } from "@/types/pages/landing.types";

export async function generateStaticParams() {
  const pages = await getLandingPages();
  return pages.flatMap((page) => (page ? [{ landing: page.slug }] : []));
}

export async function generateMetadata({
  params,
}: LandingPageProps): Promise<Metadata> {
  const { landing } = await params;
  const data = await getLandingPage(landing);

  return buildMetadata({
    seo: data?.seoFields,
    path: [landing],
    fallback: {
      title: data?.title,
    },
  });
}

export default async function LandingPage({ params }: LandingPageProps) {
  const { landing } = await params;

  const data = await getLandingPage(landing);
  if (!data) return notFound();

  const Template = LandingTemplates[data.template];
  if (!Template) return notFound();

  return (
    <div className="relative flex flex-1 flex-col">
      <Template data={data} />
    </div>
  );
}
