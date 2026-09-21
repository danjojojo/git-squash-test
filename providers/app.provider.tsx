"use client";

import { useState } from "react";
import { ThemeProvider } from "next-themes";
import { Toaster } from "@/components/ui/sonner";
import { LenisProvider } from "./lenis.provider";
import { GlobalProvider } from "./global.provider";
import { HeaderProvider } from "./header.provider";
import { AppProgressProvider } from "@bprogress/next";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { CookieModal } from "@/components/client/cookies/CookieModal";
import { GoogleAnalyticsProvider } from "./google-analytics.provider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { AppProviderProps } from "@/types/provider.types";

if (
  typeof window !== "undefined" &&
  process.env.NEXT_PUBLIC_APP_ENV !== "production"
) {
  const originalError = console.error;
  console.error = (...args: unknown[]) => {
    if (
      typeof args[0] === "string" &&
      args[0].includes("Encountered a script tag")
    ) {
      return;
    }
    originalError(...args);
  };
}

export function AppProvider({ children, global }: AppProviderProps) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
          },
        },
      })
  );

  return (
    <AppProgressProvider
      height="4px"
      color="#ff7b00"
      options={{ showSpinner: false }}
      shallowRouting
    >
      <QueryClientProvider client={queryClient}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <GoogleAnalyticsProvider>
            <LenisProvider>
              <GlobalProvider
                value={{
                  siteSettings: global.siteSettings,
                  map: global.map,
                  socials: global.socials,
                  contactInfo: global.contactInfo,
                  cookieConsent: global.cookieConsent,
                }}
              >
                <HeaderProvider>
                  {children}
                  <CookieModal />
                </HeaderProvider>
              </GlobalProvider>
            </LenisProvider>
          </GoogleAnalyticsProvider>
          <Toaster richColors closeButton />
        </ThemeProvider>
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </AppProgressProvider>
  );
}
