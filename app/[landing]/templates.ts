import { AboutUsTemplate } from "@/components/templates/landing/AboutUsTemplate";
import { CareersTemplate } from "@/components/templates/landing/CareersTemplate";
import { ContactUsTemplate } from "@/components/templates/landing/ContactUsTemplate";
import { HomeTemplate } from "@/components/templates/landing/HomeTemplate";
import { IndustriesTemplate } from "@/components/templates/landing/IndustriesTemplate";
import { ServicesTemplate } from "@/components/templates/landing/ServicesTemplate";
import { StoriesTemplate } from "@/components/templates/landing/StoriesTemplate";
import { LandingPageTemplatesType } from "@/types/pages/landing.types";

export const LandingTemplates: LandingPageTemplatesType = {
  About_Us: AboutUsTemplate,
  Contact_Us: ContactUsTemplate,
  Careers: CareersTemplate,
  Stories: StoriesTemplate,
  Industries: IndustriesTemplate,
  Services: ServicesTemplate,
  Home: HomeTemplate
};
