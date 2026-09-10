import dynamic from "next/dynamic";
import type { LandingPageTemplatesType } from "@/types/pages/landing.types";

export const LandingTemplates: LandingPageTemplatesType = {
  About_Us: dynamic(() =>
    import("@/components/templates/landing/AboutUsTemplate").then(
      (t) => t.AboutUsTemplate
    )
  ),
  Contact_Us: dynamic(() =>
    import("@/components/templates/landing/ContactUsTemplate").then(
      (t) => t.ContactUsTemplate
    )
  ),
  Careers: dynamic(() =>
    import("@/components/templates/landing/CareersTemplate").then(
      (t) => t.CareersTemplate
    )
  ),
  Stories: dynamic(() =>
    import("@/components/templates/landing/StoriesTemplate").then(
      (t) => t.StoriesTemplate
    )
  ),
  Industries: dynamic(() =>
    import("@/components/templates/landing/IndustriesTemplate").then(
      (t) => t.IndustriesTemplate
    )
  ),
  Services: dynamic(() =>
    import("@/components/templates/landing/ServicesTemplate").then(
      (t) => t.ServicesTemplate
    )
  ),
  Home: dynamic(() =>
    import("@/components/templates/landing/HomeTemplate").then(
      (t) => t.HomeTemplate
    )
  ),
  Utility: dynamic(() =>
    import("@/components/templates/landing/UtilityTemplate").then(
      (t) => t.UtilityTemplate
    )
  ),
};
