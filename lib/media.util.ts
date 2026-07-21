/**
 * Resolves Strapi media URLs to absolute paths.
 *
 * Requires NEXT_PUBLIC_STRAPI_API_URL in your environment for relative paths
 * returned by a locally-hosted Strapi instance. Production Strapi instances
 * typically return absolute URLs and need no base prefix.
 */
const STRAPI_BASE = process.env.NEXT_PUBLIC_STRAPI_API_URL ?? "";

export function resolveMediaUrl(url: string): string {
  if (!url) return "";
  const isExternalLink = url.startsWith("http") || url.startsWith("https");
  return isExternalLink ? url : `${STRAPI_BASE}${url}`;
}
