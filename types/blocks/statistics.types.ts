import type { StatisticsFragmentFragment } from "@/lib/graphql/generated/graphql";

export interface StatisticsProps {
  data: StatisticsFragmentFragment;
  variant?: "blue" | "deep-blue";
}
