import type { FooterQuery } from "@/lib/graphql/generated/graphql";

export type FooterData = NonNullable<FooterQuery["footer"]>;
export type FooterPageItem = NonNullable<FooterData["pages"][number]>;
export type FooterServiceItem = NonNullable<FooterData["services"][number]>;

export interface FooterClientProps {
  footer: FooterData;
}

export interface FooterBottomBarProps {
  copyright: NonNullable<FooterQuery["footer"]>["copyright"];
  privacyPolicyPage: NonNullable<FooterQuery["footer"]>["privacyPolicyPage"];
  termsOfServicePage: NonNullable<FooterQuery["footer"]>["termsOfServicePage"];
  whistleBlowerPolicyPage: NonNullable<
    FooterQuery["footer"]
  >["whistleBlowerPolicyPage"];
}

export interface FooterColumnProps {
  title: string;
  links: (FooterPageItem | FooterServiceItem)[];
  linkPrefix?: string;
  className?: string;
}
