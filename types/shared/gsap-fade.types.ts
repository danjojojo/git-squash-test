import type { ReactNode } from "react";

export type GSAPFadeFlow =
  "fade-to-top" | "fade-to-bottom" | "fade-to-left" | "fade-to-right";

interface GSAPFadeBaseProps {
  children: ReactNode;
  delay?: number;
  speed?: number;
  stagger?: number;
  disableFade?: boolean;
  triggerOnMount?: boolean;
  className?: string;
  start?: string;
}

interface GSAPFadeVerticalProps extends GSAPFadeBaseProps {
  flow: "fade-to-top" | "fade-to-bottom";
  offsetY?: number;
}

interface GSAPFadeHorizontalProps extends GSAPFadeBaseProps {
  flow: "fade-to-left" | "fade-to-right";
  offsetX?: number;
}

export type GSAPFadeProps = GSAPFadeVerticalProps | GSAPFadeHorizontalProps;
