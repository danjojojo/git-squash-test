import { getSiteSettings } from "@/services/layout.service";
import { notFound } from "next/navigation";
import LandingPage from "./[landing]/page";

export default async function Home() {
  const siteSettings = await getSiteSettings();

  if (!siteSettings || !siteSettings.homepage) return notFound();

  return (
    <LandingPage
      params={Promise.resolve({ landing: siteSettings.homepage.slug })}
    />
  );
}
