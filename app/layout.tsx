import "@/styles/globals.css";
import { resolveMediaUrl } from "@/lib/url.util";
import { AppProvider } from "@/providers/app.provider";
import { Header } from "@/components/server/layout/Header";
import { Footer } from "@/components/server/layout/Footer";
import { getSiteSettings, getGlobalData } from "@/services/global.service";
import { aptosLight, aptos, aptosSemiBold, aptosMono } from "@/lib/fonts.util";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getSiteSettings();
  return {
    title: "AC Logistics",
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
  const globalData = await getGlobalData();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${aptosLight.variable} ${aptos.variable} ${aptosSemiBold.variable} ${aptosMono.variable} custom-scrollbar h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <AppProvider globalData={globalData}>
          <Header />
          <main>{children}</main>
          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}
