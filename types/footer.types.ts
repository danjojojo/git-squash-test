import type {
  FooterQuery,
  SocialsQuery,
} from "@/lib/graphql/generated/graphql";

export type FooterData = NonNullable<FooterQuery["footer"]>;
export type FooterPageItem = NonNullable<FooterData["pages"][number]>;
export type FooterServiceItem = NonNullable<FooterData["services"][number]>;

export type SocialsData = NonNullable<SocialsQuery["social"]>;

export type FooterClientProps = {
  footer: FooterData;
  socials: SocialsData | null;
};

export interface FooterBottomBarProps {
  copyright: NonNullable<FooterQuery["footer"]>["copyright"];
  privacyPolicyPage: NonNullable<FooterQuery["footer"]>["privacyPolicyPage"];
  termsOfServicePage: NonNullable<FooterQuery["footer"]>["termsOfServicePage"];
  cookieSettingsPage: NonNullable<FooterQuery["footer"]>["cookieSettingsPage"];
}
