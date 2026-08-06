"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { ThemeProvider } from "next-themes";
import { useState } from "react";
import { Toaster } from "@/components/ui/sonner";
import { Scroller } from "@/components/ui/scroller";
import { SiteSettingsProvider } from "@/contexts/site-settings.context";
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

export default function AppProvider({
  children,
  siteSettings,
}: AppProviderProps) {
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
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <SiteSettingsProvider value={siteSettings}>
          <Scroller>
            {children}
          </Scroller>
        </SiteSettingsProvider>
        <Toaster richColors closeButton />
      </ThemeProvider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
