import type { Enum_Componentglobalcta_Variant } from "@/lib/graphql/generated/graphql";
import { SiteSettingsQuery } from "@/lib/graphql/generated/graphql";

export type CtaVariant = Enum_Componentglobalcta_Variant;
export type CtaSize = "large" | "small";

type CtaBase = {
  label: string;
  variant?: CtaVariant | null;
  size?: CtaSize;
  /** Shows the ArrowRight icon. Defaults to true. */
  showIcon?: boolean;
  className?: string;
  type?: "Page" | "JobPosting" | "Industry" | "Story" | "Service";
};

/** Renders as a Next.js Link — use for navigation CTAs. */
type CtaAsLink = CtaBase & {
  as: "link";
  href: string;
  newTab?: boolean;
  onClick?: () => void;
};

/** Renders as a <button> — use for form submissions or JS-triggered actions. */
type CtaAsButton = CtaBase & {
  as?: "button";
  htmlType?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
};

export type CtaProps = CtaAsLink | CtaAsButton;

export interface CtaRouteProps {
  settings: SiteSettingsQuery["siteSetting"];
  type: CtaProps["type"];
  href: string;
}
