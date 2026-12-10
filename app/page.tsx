import { notFound } from "next/navigation";
import LandingPage from "./[landing]/page";
import { buildMetadata } from "@/lib/metadata.util";
import { getSiteSettings } from "@/services/global.service";
import { getLandingPage } from "@/services/landing-page.service";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const siteSettings = await getSiteSettings();
  if (!siteSettings?.homepage?.slug) {
    return buildMetadata({});
  }

  const data = await getLandingPage(siteSettings?.homepage?.slug);
  return buildMetadata({
    seo: data?.seoFields,
    path: [],
    fallback: {
      title: data?.title,
    },
  });
}

export default async function Home() {
  const siteSettings = await getSiteSettings();

  if (!siteSettings || !siteSettings.homepage) return notFound();

  return (
    <LandingPage
      params={Promise.resolve({ landing: siteSettings.homepage.slug })}
    />
  );
}
