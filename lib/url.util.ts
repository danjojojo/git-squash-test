/**
 * Resolves Strapi media URLs to absolute paths.
 *
 * Requires NEXT_PUBLIC_STRAPI_API_URL in your environment for relative paths
 * returned by a locally-hosted Strapi instance. Production Strapi instances
 * typically return absolute URLs and need no base prefix.
 */
import {
  LinkFragmentFragment,
  Enum_Componentgloballink_Redirectiontype,
} from "./graphql/generated/graphql";

const STRAPI_BASE = process.env.NEXT_PUBLIC_STRAPI_API_URL ?? "";

export function resolveMediaUrl(url: string): string {
  if (!url) return "";
  const isExternalLink = url.startsWith("http") || url.startsWith("https");
  return isExternalLink ? url : `${STRAPI_BASE}${url}`;
}

export function resolveLinkUrl(
  link: LinkFragmentFragment | null | undefined
): string {
  if (!link) return "#";
  if (
    link.redirectionType ===
      ("Page" as Enum_Componentgloballink_Redirectiontype) &&
    link.page?.slug
  ) {
    return `/${link.page.slug}`;
  }
  return link.url ?? "#";
}
