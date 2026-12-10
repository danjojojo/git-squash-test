import type { CtaRouteProps, Cta } from "@/types/shared/cta.types";

export function handleCTARoute(props: CtaRouteProps) {
  const { settings, type, href } = props;
  let newHref: string = href;
  if (!type) return null;

  const nHref = href.split("/")[1];
  const homepageSlug = settings?.homepage?.slug || "home";
  const industriesRoute = settings?.industriesRoute?.slug || "industries";
  const servicesRoute = settings?.servicesRoute?.slug || "services";
  const storiesRoute = settings?.storiesRoute?.slug || "stories";
  const jobPostingsRoute = settings?.jobPostingsRoute?.slug || "careers";

  switch (type) {
    case "Page":
      if (homepageSlug === nHref) {
        newHref = "/";
      }
      break;
    case "Industry":
      newHref = `/${industriesRoute}${href}`;
      break;
    case "Service":
      newHref = `/${servicesRoute}${href}`;
      break;
    case "Story":
      newHref = `/${storiesRoute}${href}`;
      break;
    case "JobPosting":
      newHref = `/${jobPostingsRoute}${href}`;
      break;
    default:
      break;
  }
  return newHref;
}

export function getCtaHref(cta: Cta | null) {
  return cta?.link.redirectionType === "Page" && cta.link.page?.slug
    ? `/${cta.link.page.slug}`
    : (cta?.link.url ?? "#");
}
