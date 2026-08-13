import { HomeTemplate } from "@/components/templates/landing/HomeTemplate";
import { AboutUsTemplate } from "@/components/templates/landing/AboutUsTemplate";
import { CareersTemplate } from "@/components/templates/landing/CareersTemplate";
import { StoriesTemplate } from "@/components/templates/landing/StoriesTemplate";
import { UtilityTemplate } from "@/components/templates/landing/UtilityTemplate";
import { ServicesTemplate } from "@/components/templates/landing/ServicesTemplate";
import { ContactUsTemplate } from "@/components/templates/landing/ContactUsTemplate";
import { IndustriesTemplate } from "@/components/templates/landing/IndustriesTemplate";
import type { LandingPageTemplatesType } from "@/types/pages/landing.types";

export const LandingTemplates: LandingPageTemplatesType = {
  About_Us: AboutUsTemplate,
  Contact_Us: ContactUsTemplate,
  Careers: CareersTemplate,
  Stories: StoriesTemplate,
  Industries: IndustriesTemplate,
  Services: ServicesTemplate,
  Home: HomeTemplate,
  Utility: UtilityTemplate,
};
