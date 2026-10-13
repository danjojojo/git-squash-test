"use client";

import { useLayoutEffect } from "react";
import Clarity from "@microsoft/clarity";
import { GoogleAnalytics } from "@next/third-parties/google";
import { GoogleAnalyticsScript } from "@/scripts/googleAnalyticsScript";

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID;
  
  useLayoutEffect(() => {
    // init clarity first before using the clarity.consent method
    if (clarityId) {
      Clarity.init(clarityId);
    }
  }, [clarityId]);

  return (
    <>
      <GoogleAnalyticsScript />
      {children}
      {gaId && <GoogleAnalytics gaId={gaId} />}
    </>
  );
}
