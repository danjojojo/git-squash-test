import { NumberFragmentFragment } from "@/lib/graphql/generated/graphql";

export interface AnimatedNumber {
  data: NumberFragmentFragment;
  className?: string;
}
