import { ServicesFragmentFragment } from "@/lib/graphql/generated/graphql";

export interface ServicesProps {
  data: ServicesFragmentFragment;
  showOverline?: "questionOverline" | "featureOverline";
  bgVariant?: "sky-blue" | "blue";
}

export interface ServiceCardProps {
  data: ServicesFragmentFragment["services"][number];
  showOverline?: ServicesProps["showOverline"];
  openLinkInNewTab: boolean;
  className?: string;
}
