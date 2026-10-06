/**
 * Resolves Strapi media URLs to absolute paths.
 *
 * Requires NEXT_PUBLIC_STRAPI_API_URL in your environment for relative paths
 * returned by a locally-hosted Strapi instance. Production Strapi instances
 * typically return absolute URLs and need no base prefix.
 */
import type {
  LinkFragmentFragment,
  Enum_Componentgloballink_Redirectiontype,
  MediaFragmentFragment,
} from "./graphql/generated/graphql";
import type { StrapiImageFormats } from "@/types/global.types";

const STRAPI_BASE = process.env.NEXT_PUBLIC_STRAPI_API_URL ?? "";

export function resolveMediaUrl(url: string): string {
  if (!url) return "";
  const isExternalLink = url.startsWith("http") || url.startsWith("https");
  return isExternalLink ? url : `${STRAPI_BASE}${url}`;
}

export function resolveMediaFormatUrl(
  media: MediaFragmentFragment | null | undefined,
  size: keyof StrapiImageFormats = "thumbnail"
): string {
  const formats = media?.formats as StrapiImageFormats | undefined;
  return resolveMediaUrl(formats?.[size]?.url ?? media?.url ?? "");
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

export function resolveUrlParams(key: string, value: string) {
  const url = new URL(window.location.href);
  if (value) {
    url.searchParams.set(key, value);
  } else {
    url.searchParams.delete(key);
  }
  window.history.replaceState(null, "", url);
}
