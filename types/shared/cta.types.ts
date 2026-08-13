import { SiteSettings } from "../global.types";
import { CtaFragmentFragment } from "@/lib/graphql/generated/graphql";

export type Cta = CtaFragmentFragment;
export type CtaVariant = "primary" | "secondary" | "tertiary";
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
  settings: SiteSettings | undefined;
  type: CtaProps["type"];
  href: string;
}
