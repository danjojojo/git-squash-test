import { GetDetailPage } from "@/types/pages/detail.types";
import { DEFAULT, BASE_URL, IS_PROD } from "./constants/metadata.constants";
import type {
  Metadata,
  OpenGraph,
  BuildMetadata,
} from "@/types/metadata.types";
import { resolveMediaFormatUrl } from "./url.util";

export function buildMetadata({
  seo,
  path,
  fallback,
}: BuildMetadata): Metadata {
  /** BASIC METADATA */
  const canonical =
    seo?.canonicalUrl ??
    (path ? buildCanonical(path) : undefined) ??
    DEFAULT.URL;
  const title = seo?.metaTitle ?? fallback?.title ?? DEFAULT.TITLE;
  const description =
    seo?.metaDescription ?? fallback?.description ?? DEFAULT.DESCRIPTION;

  /** IMAGES */
  const images: OpenGraph["images"] = [
    {
      url:
        (seo?.metaImage && resolveMediaFormatUrl(seo.metaImage, "small")) ||
        fallback?.imageUrl ||
        DEFAULT.IMAGE,
      alt: title,
    },
  ];

  /** ALTERNATES */
  const alternates: Metadata["alternates"] = {
    canonical,
  };

  /** OPEN GRAPH */
  const openGraph: Metadata["openGraph"] = {
    title: title ?? undefined,
    description: description ?? undefined,
    url: canonical ?? undefined,
    images: images ?? undefined,
    type: "website",
  };

  /** TWITTER */
  const twitter: Metadata["twitter"] = {
    card: "summary_large_image",
    title: title ?? undefined,
    description: description ?? undefined,
    images: images ?? undefined,
  };

  /** ROBOTS */
  const robots: Metadata["robots"] = {
    index: seo?.robots?.index ?? IS_PROD,
    follow: seo?.robots?.follow ?? IS_PROD,
  };

  return {
    title,
    description,
    alternates,
    openGraph,
    twitter,
    robots,
  };
}

function buildCanonical(path: string[] | undefined) {
  const paths = path?.join("/");
  return `${BASE_URL}/${paths}`;
}

export function buildDetailDescription(data: Awaited<GetDetailPage>) {
  let description: string | null = null;
  switch (data?.__typename) {
    case "Industry":
      description =
        data?.excerpt ??
        `Learn about AC Logistics' expertise on ${data.title}.`;
      break;
    case "Service":
      description =
        data?.excerpt ??
        `Discover how AC Logistics reliably and effectively delivers ${data.title}.`;
      break;
    case "Story":
      description = data.excerpt;
      break;
    case "JobPosting":
      const loc = data.location ? ` in ${data.location}` : "";
      const type = data.employmentType ? ` - ${data.employmentType.name}` : "";
      description = `Apply for ${data.title}${type}${data.company ? ` at ${data.company}` : ""}${loc}.`;
      break;
    default:
      break;
  }
  return description;
}

export function buildDetailImage(data: Awaited<GetDetailPage>) {
  let imageUrl: string | null = null;
  switch (data?.__typename) {
    case "Industry":
    case "Story":
    case "Service":
      imageUrl = resolveMediaFormatUrl(data?.featuredImage, "small");
      break;
    case "JobPosting":
      break;
    default:
      break;
  }
  return imageUrl;
}
