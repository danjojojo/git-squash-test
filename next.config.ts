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
        pathname: "/**"
      }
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

export default nextConfig;
