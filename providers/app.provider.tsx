"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { ThemeProvider } from "next-themes";
import { useState } from "react";
import { Toaster } from "@/components/ui/sonner";
import { GlobalProvider } from "./global.provider";
import { LenisProvider } from "./lenis.provider";
import { MapPinProvider } from "./map-pin.provider";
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
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <LenisProvider>
          <GlobalProvider
            value={{
              siteSettings: global.siteSettings,
              map: global.map,
              socials: global.socials,
              contactInfo: global.contactInfo,
            }}
          >
            {children}
          </GlobalProvider>
        </LenisProvider>
        <Toaster richColors closeButton />
      </ThemeProvider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
