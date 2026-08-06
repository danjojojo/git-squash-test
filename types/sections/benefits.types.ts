import type { BenefitsFragmentFragment } from "@/lib/graphql/generated/graphql";

export interface BenefitsProps {
  data: BenefitsFragmentFragment;
  cardOrientation?: "portrait" | "wide";
}
