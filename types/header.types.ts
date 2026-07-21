import type {
  HeaderQuery,
  IndustriesTabsQuery,
  ServicesTabsQuery,
} from "@/lib/graphql/generated/graphql";

export type NavHeaderData = NonNullable<HeaderQuery["header"]>;
export type NavPage = NonNullable<NonNullable<NavHeaderData["pages"]>[number]>;
export type NavCta = NonNullable<NavHeaderData["cta"]>;
export type NavServiceItem = NonNullable<
  NonNullable<ServicesTabsQuery["services"]>[number]
>;
export type NavIndustryItem = NonNullable<
  NonNullable<IndustriesTabsQuery["industries"]>[number]
>;
export type MegaMenuType = "Services" | "Industries";

export type NavHeaderClientProps = {
  header: NavHeaderData;
  services: ServicesTabsQuery["services"];
  industries: IndustriesTabsQuery["industries"];
  /** When true, starts transparent and fills on scroll (e.g. Home page hero). */
  transparent?: boolean;
};

export type MegaMenuProps = {
  openMenu: MegaMenuType;
  megaMenuPage: NavPage | undefined;
  megaMenuItems: NavServiceItem[] | NavIndustryItem[];
  onClose: () => void;
};

export type MobileMenuProps = {
  header: NavHeaderData;
  pages: NavPage[];
  services: NavServiceItem[];
  industries: NavIndustryItem[];
  mobileSub: MegaMenuType | null;
  setMobileSub: (type: MegaMenuType | null) => void;
  onClose: () => void;
  pathname: string;
};
