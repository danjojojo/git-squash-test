import { Benefits } from "@/components/client/section/Benefits";
import type { BenefitsProps } from "@/types/sections/benefits.types";

export function BenefitsSection({
  data,
  cardOrientation = "wide",
}: BenefitsProps) {
  return <Benefits data={data} cardOrientation={cardOrientation} />;
}
