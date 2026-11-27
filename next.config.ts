import { withSentryConfig } from "@sentry/nextjs/config";
import type { NextConfig } from "next";

const isLocalStrapi = process.env.STRAPI_API_URL?.includes("localhost");

const nextConfig: NextConfig = {
  allowedDevOrigins:
    process.env.NODE_ENV === "development"
      ? ["fairly-related-martin.ngrok-free.app"]
      : undefined,
  images: {
    unoptimized: true,
    dangerouslyAllowLocalIP: isLocalStrapi,
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "1337",
        pathname: "/uploads/**",
      },
      {
        protocol: "https",
        hostname: "cms-dev-aclogistics.make.technology",
        pathname: "/uploads/**",
      },
      {
        protocol: "https",
        hostname: "acl-corporate-web.s3.ap-southeast-1.amazonaws.com",
        pathname: "/**",
      },
    ],
  },
  async headers() {
    const isDevelopment =
      process.env.NODE_ENV === "development" ||
      process.env.NEXT_PUBLIC_APP_ENV === "development";
    const cacheValue = isDevelopment
      ? "no-cache, no-store, must-revalidate"
      : "public, s-maxage=60, stale-while-revalidate=600";

    return [
      {
        source: "/((?!api|_next/).*)",
        headers: [
          {
            key: "Cache-Control",
            value: cacheValue,
          },
        ],
      },
    ];
  },
};

export default withSentryConfig(nextConfig, {
  // For all available options, see:
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/sourcemaps/uploading/bundler-plugin-options/

  org: process.env.SENTRY_ORG,

  project: process.env.SENTRY_PROJECT,

  // Only print logs for uploading source maps in CI
  silent: !process.env.CI,

  // For all available options, see:
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

  // Upload a larger set of source maps for prettier stack traces (increases build time)
  widenClientFileUpload: true,

  // Routes browser events through a same-origin Next.js rewrite to circumvent ad-blockers.
  // Must not match any Next.js middleware/proxy matcher.
  // tunnelRoute: "/monitoring",

  webpack: {
    // Enables automatic instrumentation of Vercel Cron Monitors. (Does not yet work with App Router route handlers.)
    // See the following for more information:
    // https://docs.sentry.io/product/crons/
    // https://vercel.com/docs/cron-jobs
    automaticVercelMonitors: true,

    // Tree-shaking options for reducing bundle size
    treeshake: {
      // Automatically tree-shake Sentry logger statements to reduce bundle size
      removeDebugLogging: true,
    },
  },
});
