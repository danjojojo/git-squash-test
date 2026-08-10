import { aptosLight, aptos, aptosSemiBold, aptosMono } from "@/lib/fonts.util";
import { AppProvider } from "@/providers/app.provider";
import { Header } from "@/components/server/layout/Header";
import { Footer } from "@/components/server/layout/Footer";
import { resolveMediaUrl } from "@/lib/url.util";
import {
  getSiteSettings,
  getMap,
  getSocials,
  getContactInfo,
} from "@/services/global.service";
import type { Metadata } from "next";
import "@/styles/globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getSiteSettings();

  return {
    title: "AC Logistics",
    description:
      "As a solutions-based logistics company, we deliver excellence in international and domestic logistics to help businesses grow and succeed.",
    icons: {
      icon: data?.favicon?.url
        ? resolveMediaUrl(data.favicon.url)
        : "/favicon.ico",
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [siteSettings, map, socials, contactInfo] = await Promise.all([
    getSiteSettings(),
    getMap(),
    getSocials(),
    getContactInfo(),
  ]);

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${aptosLight.variable} ${aptos.variable} ${aptosSemiBold.variable} ${aptosMono.variable} custom-scrollbar h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <AppProvider
          global={{
            siteSettings,
            map,
            socials,
            contactInfo,
          }}
        >
          <Header />
          <main>{children}</main>
          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}
