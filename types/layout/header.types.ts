import type {
  HeaderQuery,
  NavigationBaseFragmentFragment,
  NavigationIndustriesFragmentFragment,
  NavigationServicesFragmentFragment,
} from "@/lib/graphql/generated/graphql";

export type NavHeaderData = NonNullable<HeaderQuery["header"]>;

// FOR COMPONENTS

export type HeaderClientProps = {
  header: NavHeaderData;
};

export type MobileHeaderProps = {
  header: NavHeaderData;
};

export interface NavigationProps extends NavigationBaseFragmentFragment {
  items?:
    | NavigationServicesFragmentFragment["services"]
    | NavigationIndustriesFragmentFragment["industries"];
}

export interface MenuProps {
  type: "hamburger" | "close";
}

export interface LogoProps {
  header: NavHeaderData;
  type: "desktop" | "mobile";
}

// FOR HEADER CONTEXT

export interface ToggleMenu {
  title: string;
  menuUrl: string;
  items: NavigationProps["items"];
}

export interface MenuState {
  open: boolean;
  title?: string | null;
  url?: string | null;
  items?: NavigationProps["items"] | null;
}

export interface MobileHeader {
  open: boolean;
  menu?: MenuState | null;
}
