import type { Metadata } from "next";
import { aptosLight, aptos, aptosSemiBold, aptosMono } from "@/lib/fonts";
import AppProvider from "@/providers/app-provider";
// import { Header } from "@/components/server/layout/Header";
// import { Footer } from "@/components/server/layout/Footer";
import { getSiteSettings } from "@/services/layout.service";
import { resolveMediaUrl } from "@/lib/url.util";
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
  const siteSettings = await getSiteSettings();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${aptosLight.variable} ${aptos.variable} ${aptosSemiBold.variable} ${aptosMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <AppProvider siteSettings={siteSettings}>
          {/* <Header /> */}
          <main>{children}</main>
          {/* <Footer /> */}
        </AppProvider>
      </body>
    </html>
  );
}
