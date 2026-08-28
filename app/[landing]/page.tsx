import { notFound } from "next/navigation";
import { getLandingPage } from "@/services/landing-page.service";
import { LandingPageProps } from "@/types/pages/landing.types";
import { LandingTemplates } from "./templates";
import { Metadata } from "next";

export async function generateMetadata({
  params,
}: LandingPageProps): Promise<Metadata> {
  const { landing } = await params;
  const data = await getLandingPage(landing);
  if (!data)
    return {
      title: "AC Logistics",
    };

  return {
    title: data.title,
  };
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
