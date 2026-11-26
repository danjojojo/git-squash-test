import type {
  BenefitsFragmentFragment,
  Enum_Componentcardcardicon_Icon,
} from "@/lib/graphql/generated/graphql";

export interface BenefitsProps {
  data: BenefitsFragmentFragment;
  cardOrientation?: "portrait" | "wide";
}

export interface BenefitCardProps {
  icon: Enum_Componentcardcardicon_Icon | null;
  title: string;
  subtitle: string | null;
}
