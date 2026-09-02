"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import { GoogleAnalyticsScript } from "@/scripts/googleAnalyticsScript";
import React from "react";

export function GoogleAnalyticsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  return (
    <>
      <GoogleAnalyticsScript />
      {children}
      {gaId && <GoogleAnalytics gaId={gaId} />}
    </>
  );
}
