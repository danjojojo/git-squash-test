import { Redirection } from "@/components/client/section/Redirection";
import type { RedirectionSectionProps } from "@/types/sections/redirection.types";

export function RedirectionSection({ data }: RedirectionSectionProps) {
  if (!data) return null;

  return <Redirection data={data} />;
}
