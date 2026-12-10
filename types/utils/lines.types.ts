export interface LineProps {
  className?: string;
  hideMobileLine?: boolean;
}

export interface LeftCurvedLineProps extends LineProps {
  variant?: "light" | "dark";
}

export type ZigzagLineProps = LeftCurvedLineProps;
