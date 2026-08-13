import type { ViewProps } from "@/types/layout/view.types";
import { cn } from "@/lib/utils";

export function View({ className, children }: ViewProps) {
  return <div className={cn(`max-w-[1536px]`, className)}>{children}</div>;
}
